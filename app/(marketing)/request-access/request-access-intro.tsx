"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryForm } from "@/components/marketing/enquiry-form";
import { pricingConfig } from "@/lib/pricing";

export function RequestAccessIntro() {
  const searchParams = useSearchParams();
  const plan = pricingConfig.plans.find((item) => item.id === searchParams.get("plan"));

  return (
    <>
      <div className="lg:col-span-5">
        <p className="text-sm text-mint">Request access</p>
        <h1 className="mt-3 font-heading text-4xl">
          {plan ? `Enquire about ${plan.name}` : "Request access to Liquivanta"}
        </h1>
        <p className="mt-4 text-base leading-7 text-secondary">
          Tell us about your business and the cash planning problem you need to solve. This is an access enquiry, not a checkout.
        </p>
      </div>
      <div className="rounded-[16px] border border-border bg-surface p-6 lg:col-span-7">
        <EnquiryForm
          defaultCategory={plan ? "Pricing and plans" : "Access request"}
          defaultPlan={plan?.name}
          submitLabel="Send access request"
        />
      </div>
    </>
  );
}
