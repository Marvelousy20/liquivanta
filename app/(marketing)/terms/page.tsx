import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description: "Terms covering permitted use of Liquivanta, forecast limitations, user responsibilities and commercial enquiries.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <main className="marketing-shell py-16">
      <article className="mx-auto max-w-3xl">
        <p className="text-sm text-mint">Legal</p>
        <h1 className="mt-3 font-heading text-4xl">Terms of Service</h1>
        <div className="mt-8 space-y-8 text-sm leading-7 text-secondary">
          <section>
            <h2 className="font-heading text-2xl text-text">The service</h2>
            <p className="mt-3">
              Liquivanta provides AI-powered cash flow forecasting and financial intelligence tools. It is not a bank, lender, payment processor, accounting ledger, investment adviser or debt collection service. A registered legal entity and governing law must be confirmed by the owner before launch.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-2xl text-text">Permitted use</h2>
            <p className="mt-3">
              You may use the website and session workspace to explore forecasts, scenarios and reports for businesses you are authorised to represent. You may not misuse the service, attempt to disrupt it, or submit unlawful content.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-2xl text-text">User responsibilities</h2>
            <p className="mt-3">
              You are responsible for the accuracy of records, opening balances, currencies and assumptions you provide. You must have the right to use any financial information you upload. Do not send sensitive financial documents through public enquiry forms.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-2xl text-text">Forecast limitations</h2>
            <p className="mt-3">
              Forecasts, scenarios and insights are informational estimates based on the data and assumptions available at the time. They are not guarantees of future cash outcomes and they are not regulated financial, tax, legal or investment advice. Liquivanta does not move funds or make financial decisions automatically.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-2xl text-text">AI features</h2>
            <p className="mt-3">
              Where AI analysis is available, outputs are suggestions for review. They may be incomplete or incorrect. You remain responsible for checking categories, assumptions and any action you take.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-2xl text-text">Intellectual property</h2>
            <p className="mt-3">
              The Liquivanta name, interface and original materials belong to the product owner. You retain rights in the financial records you provide. You grant only the limited permission needed to process those records for the service you request.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-2xl text-text">Commercial terms</h2>
            <p className="mt-3">
              Paid plans, fees and service levels are agreed through enquiry and are not completed by checkout on this website. Access to commercial features may require a separate agreement.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-2xl text-text">Contact</h2>
            <p className="mt-3">
              Questions about these terms can be sent through the Contact page.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
