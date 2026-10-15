import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { type StripeEnv, verifyWebhook } from "@/lib/stripe.server";
import { createStripeClient } from "@/lib/stripe.server";
import { syncMembership } from "@/utils/membership-sync.server";

let _supabase: ReturnType<typeof createClient<Database>> | null = null;
function getSupabase() {
  if (!_supabase) {
    _supabase = createClient<Database>(
      process.env['SUPABASE_URL']!,
      process.env['SUPABASE_SERVICE_ROLE_KEY']!
    );
  }
  return _supabase;
}

async function markSubmissionPaid(session: any) {
  const submissionId = session.metadata?.submissionId;
  if (!submissionId) {
    return;
  }
  await getSupabase()
    .from("submissions")
    .update({ payment_status: "paid", paid_at: new Date().toISOString() })
    .eq("id", submissionId)
    .eq("payment_status", "pending");
}

async function handleWebhook(req: Request, env: StripeEnv) {
  const event = await verifyWebhook(req, env);

  switch (event.type) {
    case "customer.subscription.created":
    case "customer.subscription.updated":
    case "customer.subscription.deleted":
      await syncMembership(await createStripeClient(env).subscriptions.retrieve(event.data.object.id), env);
      break;
    case "checkout.session.completed": {
      const session = event.data.object;
      if (session.payment_status !== "unpaid") {
        await markSubmissionPaid(session);
        if (session.subscription) await syncMembership(await createStripeClient(env).subscriptions.retrieve(typeof session.subscription === "string" ? session.subscription : session.subscription.id), env);
      }
      break;
    }
    case "checkout.session.async_payment_succeeded":
      await markSubmissionPaid(event.data.object);
      break;
    default:
      console.log("Unhandled event:", event.type);
  }
}

export const Route = createFileRoute("/api/public/payments/webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const rawEnv = new URL(request.url).searchParams.get("env");
        if (rawEnv !== "sandbox" && rawEnv !== "live") {
          console.error("Webhook received with invalid or missing env query parameter:", rawEnv);
          return Response.json({ received: true, ignored: "invalid env" });
        }
        const env: StripeEnv = rawEnv;
        try {
          await handleWebhook(request, env);
          return Response.json({ received: true });
        } catch (e) {
          console.error("Webhook error:", e);
          return new Response("Webhook error", { status: 400 });
        }
      },
    },
  },
});
