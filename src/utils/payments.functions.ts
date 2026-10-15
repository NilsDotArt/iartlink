import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { type StripeEnv, createStripeClient, getStripeErrorMessage } from "@/lib/stripe.server";

type CheckoutSessionResult =
  | { clientSecret: string }
  | { error: string };

export async function resolveOrCreateCustomer(
  stripe: ReturnType<typeof createStripeClient>,
  options: { email?: string; userId?: string },
): Promise<string> {
  const userId = options.userId;
  const email = options.email;
  if (userId && !/^[a-zA-Z0-9_-]+$/.test(userId)) {
    throw new Error("Invalid userId");
  }
  if (userId) {
    const found = await stripe.customers.search({
      query: `metadata['userId']:'${userId}'`,
      limit: 1,
    });
    const match = found.data[0];
    if (match) return match.id;
  }
  if (email) {
    const existing = await stripe.customers.list({ email, limit: 1 });
    const customer = existing.data[0];
    if (customer) {
      if (userId && customer.metadata?.['userId'] !== userId) {
        await stripe.customers.update(customer.id, {
          metadata: { ...customer.metadata, userId },
        });
      }
      return customer.id;
    }
  }
  const created = await stripe.customers.create({
    ...(email ? { email } : {}),
    ...(userId ? { metadata: { userId } } : {}),
  });
  return created.id;
}

// Entry-fee checkout for an artwork submission. The amount is ALWAYS read
// from the database (recomputed by trigger from the artwork count) — the
// client never supplies a price.
export const createSubmissionCheckout = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { submissionId: string; returnUrl: string; environment: StripeEnv }) => {
    if (!/^[0-9a-f-]{36}$/i.test(data.submissionId)) throw new Error("Invalid submissionId");
    return data;
  })
  .handler(async ({ data, context }): Promise<CheckoutSessionResult> => {
    const { supabase, userId } = context;

    const { data: sub, error: subError } = await supabase
      .from("submissions")
      .select("id, user_id, artist_name, amount_cents, payment_status")
      .eq("id", data.submissionId)
      .single();
    if (subError || !sub) return { error: "Submission not found" };
    if (sub.user_id !== userId) return { error: "Not your submission" };
    if (sub.payment_status === "paid") return { error: "This entry is already paid" };
    if (!sub.amount_cents || sub.amount_cents < 50) return { error: "Invalid entry fee" };

    try {
      const { data: { user } } = await supabase.auth.getUser();
      const stripe = createStripeClient(data.environment);
      const customerId = await resolveOrCreateCustomer(stripe, {
        ...(user?.email ? { email: user.email } : {}),
        userId,
      });

      const session = await stripe.checkout.sessions.create({
        line_items: [{
          price_data: {
            currency: "usd",
            product_data: { name: "Competition entry fee" },
            unit_amount: sub.amount_cents,
          },
          quantity: 1,
        }],
        mode: "payment",
        ui_mode: "embedded_page",
        return_url: data.returnUrl,
        customer: customerId,
        payment_intent_data: { description: "Competition entry fee" },
        metadata: { userId, submissionId: sub.id },
      });

      return { clientSecret: session.client_secret ?? "" };
    } catch (error) {
      return { error: getStripeErrorMessage(error) };
    }
  });

// Called on the checkout return page: verifies the session with Stripe and
// marks the submission paid. Makes the flow robust even if the webhook is
// delayed or undelivered.
export const confirmSubmissionPayment = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { sessionId: string; environment: StripeEnv }) => {
    if (!/^cs_(test|live)_[a-zA-Z0-9]+$/.test(data.sessionId)) throw new Error("Invalid sessionId");
    return data;
  })
  .handler(async ({ data, context }): Promise<{ paid: boolean } | { error: string }> => {
    const { supabase, userId } = context;
    try {
      const stripe = createStripeClient(data.environment);
      const session = await stripe.checkout.sessions.retrieve(data.sessionId);
      const submissionId = session.metadata?.['submissionId'];
      if (!submissionId || session.metadata?.['userId'] !== userId) {
        return { error: "Session does not match your account" };
      }
      if (session.payment_status !== "paid") return { paid: false };

      const { data: sub } = await supabase
        .from("submissions")
        .select("id, user_id, payment_status")
        .eq("id", submissionId)
        .single();
      if (!sub || sub.user_id !== userId) return { error: "Submission not found" };
      if (sub.payment_status === "paid") return { paid: true };

      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      await supabaseAdmin
        .from("submissions")
        .update({ payment_status: "paid", paid_at: new Date().toISOString() })
        .eq("id", submissionId)
        .eq("payment_status", "pending");
      return { paid: true };
    } catch (error) {
      return { error: getStripeErrorMessage(error) };
    }
  });
