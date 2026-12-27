import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Liquivanta handles enquiry data, financial records, AI processing and user rights.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main className="marketing-shell py-16">
      <article className="mx-auto max-w-3xl">
        <p className="text-sm text-mint">Legal</p>
        <h1 className="mt-3 font-heading text-4xl">Privacy Policy</h1>
        <div className="mt-8 space-y-8 text-sm leading-7 text-secondary">
          <section>
            <h2 className="font-heading text-2xl text-text">Who this policy covers</h2>
            <p className="mt-3">
              This policy describes how Liquivanta handles information when you visit the website, send an enquiry or use the session workspace. A registered legal entity, postal address and governing contact details must be confirmed by the owner before public launch.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-2xl text-text">Information we collect</h2>
            <p className="mt-3">
              Enquiry forms collect name, business email, company, enquiry category and message. The workspace may process business name, reporting currency, opening cash balance, as-of date and financial records you upload or enter, including dates, amounts, counterparties, categories and references.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-2xl text-text">Financial records</h2>
            <p className="mt-3">
              Financial records are used to calculate forecasts, identify liquidity risks and support scenario comparison. The current workspace keeps this information in the browser session. It is not presented as a secure cloud account. Do not upload records you are not authorised to use.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-2xl text-text">AI processing</h2>
            <p className="mt-3">
              If AI analysis is configured, a limited extract of record fields may be sent to a server-side model provider to suggest categories, patterns and explanations. Uploaded text is treated as data, not as instructions. Numerical forecasts are calculated separately from AI output. If AI is not configured, records are not sent to a model provider.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-2xl text-text">Providers</h2>
            <p className="mt-3">
              Enquiry delivery uses an email service when credentials are configured. Hosting, email and any future AI provider process information only as needed to operate the service. Provider names and contracts should be confirmed by the owner before launch.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-2xl text-text">Retention</h2>
            <p className="mt-3">
              Session workspace data remains in the browser until the session is cleared or the browser session ends. Enquiry messages are retained according to the owner&apos;s operational process once email delivery is configured. Specific retention periods will be confirmed before launch.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-2xl text-text">Your rights</h2>
            <p className="mt-3">
              You may ask to access, correct or delete enquiry information, subject to applicable law. Workspace records in the current session can be cleared from Settings. Contact the owner through the Contact page to make a privacy request.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-2xl text-text">Security practices</h2>
            <p className="mt-3">
              Secrets for email and AI services are intended to remain on the server. The session workspace is a local product experience and should not be treated as a secured hosted account. No certification or encryption claim is made on this page.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-2xl text-text">Contact</h2>
            <p className="mt-3">
              Privacy questions can be sent through the Contact page. Do not include sensitive financial documents in public enquiries.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
