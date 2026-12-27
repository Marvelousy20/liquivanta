import { Suspense } from "react";
import { EnquiryForm } from "@/components/marketing/enquiry-form";
import { pageMetadata } from "@/lib/metadata";
import { RequestAccessIntro } from "./request-access-intro";

export const metadata = pageMetadata({
  title: "Request access",
  description: "Request access to Liquivanta plans for AI-powered cash flow forecasting and financial intelligence.",
  path: "/request-access",
});

export default function RequestAccessPage() {
  return (
    <main className="marketing-shell grid gap-10 py-16 lg:grid-cols-12">
      <Suspense fallback={<RequestAccessFallback />}>
        <RequestAccessIntro />
      </Suspense>
    </main>
  );
}

function RequestAccessFallback() {
  return (
    <>
      <div className="lg:col-span-5">
        <p className="text-sm text-mint">Request access</p>
        <h1 className="mt-3 font-heading text-4xl">Request access to Liquivanta</h1>
      </div>
      <div className="rounded-[16px] border border-border bg-surface p-6 lg:col-span-7">
        <EnquiryForm defaultCategory="Access request" submitLabel="Send access request" />
      </div>
    </>
  );
}
