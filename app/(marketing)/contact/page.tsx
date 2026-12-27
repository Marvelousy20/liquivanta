import { EnquiryForm } from "@/components/marketing/enquiry-form";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Liquivanta about AI-powered cash flow forecasting, product questions, plan enquiries or support.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="marketing-shell grid gap-10 py-16 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="text-sm text-mint">Contact</p>
        <h1 className="mt-3 font-heading text-4xl">Talk to us about cash forecasting.</h1>
        <p className="mt-4 text-base leading-7 text-secondary">
          Use this form for product questions, plan enquiries and access requests. Messages are delivered only when the email service is configured.
        </p>
        <div className="mt-8 space-y-4 text-sm leading-6 text-secondary">
          <p>Please do not attach or paste bank statements, account numbers or other sensitive financial documents.</p>
          <p>Liquivanta does not publish a postal address or response time on this page.</p>
          <p>
            For privacy questions, use the same form and choose the category that best matches your request. See the{" "}
            <a href="/privacy" className="text-mint hover:underline">Privacy Policy</a> for how enquiry data is handled.
          </p>
        </div>
      </div>
      <div className="rounded-[16px] border border-border bg-surface p-6 lg:col-span-7">
        <EnquiryForm />
      </div>
    </main>
  );
}
