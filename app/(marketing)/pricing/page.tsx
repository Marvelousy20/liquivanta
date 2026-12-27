import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { getPublishedRate, pricingConfig } from "@/lib/pricing";

export const metadata = pageMetadata({
  title: "Pricing",
  description:
    "Enquire about Liquivanta plans for AI-powered cash flow forecasting, scenario comparison and financial intelligence.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <main className="marketing-shell py-16">
      <p className="text-sm text-mint">Pricing</p>
      <h1 className="mt-3 max-w-3xl font-heading text-4xl sm:text-5xl">Choose a plan conversation that matches how you forecast cash.</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-secondary">
        Commercial rates are confirmed with the Liquivanta owner before they are published. Use the enquiry flow to discuss Starter, Growth or Enterprise access.
      </p>
      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {pricingConfig.plans.map((plan) => {
          const rate = getPublishedRate(plan.id);
          return (
            <article key={plan.id} className="flex flex-col rounded-[16px] border border-border bg-surface p-6">
              <h2 className="font-heading text-2xl">{plan.name}</h2>
              <p className="mt-3 text-sm leading-6 text-secondary">{plan.summary}</p>
              <p className="mt-4 text-sm text-text">{plan.intendedFor}</p>
              {rate?.amount ? (
                <p className="mt-5 font-numeric text-3xl">
                  ${rate.amount}
                  <span className="text-base text-muted"> / {rate.interval}</span>
                </p>
              ) : (
                <p className="mt-5 text-sm text-mint">Pricing confirmed on enquiry</p>
              )}
              <ul className="mt-5 space-y-2 text-sm text-secondary">
                {plan.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="mt-6">
                <Button href={`/request-access?plan=${plan.id}`} className="w-full">
                  {plan.cta}
                </Button>
              </div>
            </article>
          );
        })}
      </div>
      <p className="mt-8 max-w-2xl text-sm leading-6 text-muted">
        Liquivanta does not process payments on this website. Plan access, invoicing and commercial terms are agreed after an enquiry.
      </p>
    </main>
  );
}
