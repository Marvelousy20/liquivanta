import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Get started",
  description:
    "Open a Liquivanta session workspace to forecast cash from your records, or request access to discuss a commercial plan.",
  path: "/get-started",
});

export default function GetStartedPage() {
  return (
    <main className="marketing-shell py-16">
      <p className="text-sm text-mint">Get started</p>
      <h1 className="mt-3 max-w-3xl font-heading text-4xl sm:text-5xl">Start with a session workspace or request commercial access.</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-secondary">
        Liquivanta does not offer password sign-in until authentication is implemented. You can still open a working forecast workspace in this browser session.
      </p>
      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        <article className="rounded-[16px] border border-border bg-surface p-6">
          <h2 className="font-heading text-2xl">Session workspace</h2>
          <p className="mt-3 text-sm leading-7 text-secondary">
            Set a business name, reporting currency, opening cash balance and as-of date. Upload records, calculate forecasts and compare scenarios. Data stays in this browser session and is not a cloud account.
          </p>
          <div className="mt-6">
            <Button href="/workspace/onboarding">Open workspace</Button>
          </div>
        </article>
        <article className="rounded-[16px] border border-border bg-surface p-6">
          <h2 className="font-heading text-2xl">Request access</h2>
          <p className="mt-3 text-sm leading-7 text-secondary">
            If you want to discuss Starter, Growth or Enterprise access, send an enquiry. Commercial onboarding begins after the owner reviews the request.
          </p>
          <div className="mt-6">
            <Button href="/request-access" variant="secondary">Request access</Button>
          </div>
        </article>
      </div>
    </main>
  );
}
