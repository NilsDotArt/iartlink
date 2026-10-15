import { EmbeddedCheckoutProvider, EmbeddedCheckout } from "@stripe/react-stripe-js";
import { getStripe, getStripeEnvironment } from "@/lib/stripe";
import { createSubmissionCheckout } from "@/utils/payments.functions";

interface SubmissionCheckoutProps {
  submissionId: string;
}

export function SubmissionCheckout({ submissionId }: SubmissionCheckoutProps) {
  const fetchClientSecret = async (): Promise<string> => {
    const result = await createSubmissionCheckout({
      data: {
        submissionId,
        returnUrl: `${window.location.origin}/submit?session_id={CHECKOUT_SESSION_ID}`,
        environment: getStripeEnvironment(),
      },
    });
    if ("error" in result) throw new Error(result.error);
    if (!result.clientSecret) throw new Error("Payment did not return a client secret");
    return result.clientSecret;
  };

  return (
    <div id="checkout" className="border border-border bg-card p-4">
      <EmbeddedCheckoutProvider stripe={getStripe()} options={{ fetchClientSecret }}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  );
}
