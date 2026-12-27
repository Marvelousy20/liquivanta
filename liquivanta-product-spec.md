# Liquivanta — Product and implementation master prompt

Build Liquivanta, an AI-powered cash flow forecasting and financial planning SaaS for businesses worldwide. The name is a working brand; do not invent a registered company or domain. Follow the accompanying design master prompt. Preserve an existing architecture if present; otherwise use Next.js App Router, TypeScript, Tailwind CSS and accessible reusable components.

## Product identity

Tagline: See what's ahead. Stay financially prepared.

Liquivanta helps businesses turn existing financial records into forward-looking cash flow intelligence. It is not an accounting ledger, bank, lender, investment adviser, payment processor or debt collection tool. AI is mandatory to the product positioning: financial document interpretation, transaction categorisation suggestions, pattern recognition, scenario explanations and actionable liquidity insights. Numerical forecasts must use transparent deterministic calculations, not invented LLM arithmetic.

Target SMEs, startups, finance managers and growing businesses internationally. Support configurable currencies, dates and reporting periods; never silently combine currencies.

## Public website

Build Home, Features, How It Works, Pricing, About, Contact, Privacy Policy and Terms of Service, with accessible navigation, mobile menu and complete footer. Add sign-in and onboarding only with real authentication or a genuine access-request workflow. All public pages must work without authentication.

### Homepage

Eyebrow: AI-Powered Cash Flow Intelligence

Headline: See what's ahead. Stay financially prepared.

Description: Turn your financial records into forward-looking cash flow forecasts, uncover potential funding gaps and explore smarter financial decisions with AI.

Primary CTA: Get started. Secondary CTA: See how it works. Route to a real onboarding or access-request flow.

Hero visual: a clearly labelled illustrative cash forecast with projected balance, upcoming obligations, uncertainty band and a potential shortfall marker. Do not present example figures as customer results.

Sections: problem (fragmented records and unpredictable cash); product capabilities; five-step workflow; scenario comparison illustration; audiences; pricing summary; FAQ; final CTA. Use AI-powered naturally in hero, feature sections, About, How It Works, footer and metadata. Do not fabricate testimonials, logos, adoption figures or performance guarantees.

### How It Works

1. Upload financial records: bank CSVs, invoice exports, expense records and recurring commitments.
2. AI analyses records: suggest categories, identify recurring patterns, flag missing information and potential duplicates.
3. Forecast cash flow: calculate 30/60/90-day projected balances with assumptions and uncertainty.
4. Explore scenarios: adjust collection delays, hiring, purchases and operating costs; compare outcomes.
5. Act with clarity: review prioritised liquidity risks, recommendations and exportable reports.

### Features

AI-assisted financial record analysis; cash flow forecasting; liquidity risk detection; scenario planning; receivables and obligations visibility; AI-assisted recommendations and reporting. Explain outcomes rather than implementation jargon. No claims of automatic bank connections unless implemented.

### Pricing

Proposed commercial defaults for owner approval: Starter $29/month (one business, core forecasts); Growth $79/month (scenario comparison, advanced insights, multiple users); Enterprise custom (scoped requirements). Keep pricing in a central configuration and publish only approved rates. Until approved, use a genuine plan enquiry flow rather than fake checkout or public 'price not set' text. No invented limits, discounts or entitlements. All pricing CTAs must work.

### About

Mission: Help businesses anticipate cash flow challenges and make informed financial decisions through intelligent financial analysis.

Vision: Make forward-looking financial intelligence accessible to businesses of every size.

Explain the problem and product approach. Do not invent founders, history, offices, partnerships or regulatory status.

### Contact

Provide name, business email, company, enquiry category and message, with accessible validation and submission feedback. Configure a real server-side email delivery service (e.g. Resend) and verified recipient through environment variables. Do not invent a domain or mailbox. If credentials are missing, report the deployment blocker to the owner; never simulate success. Avoid collecting sensitive financial documents in public enquiries.

## Application experience

Build a coherent workspace with Overview, Financial Records, Forecasts, Scenarios, Insights, Reports and Settings. Use a consistent responsive shell and meaningful empty, loading, error and populated states. New users start with an empty workspace; offer a separately labelled example dataset, not fabricated personal results.

Onboarding: business name, reporting currency, opening cash balance and as-of date. Upload records with file validation, column mapping, preview, confirmation and duplicate checks. Record fields include date, amount, currency, direction, category, counterparty, reference and source. Invoices and obligations include due date, amount, payment status and expected settlement date. Distinguish actual cash transactions from expected receipts and obligations to avoid double counting. Treat internal transfers separately. Allow users to correct categories and assumptions.

Forecast engine: opening balance + expected cash inflows - expected cash outflows per period. Show daily or weekly aggregation, 30/60/90-day horizons, lowest projected balance, earliest projected shortfall and closing balance. Recurring items must have explicit cadence and end date where applicable. Show base, optimistic and conservative assumptions; do not imply statistical confidence without a validated model. Missing inputs must produce warnings rather than fabricated numbers. Display currency and as-of date. No guarantees of future outcomes.

Scenario builder: editable assumptions for delayed collections, additional payroll, one-off purchases, expense reductions and additional funding. Compare baseline and scenario cash trajectories, shortfall dates and minimum balances. Do not mutate baseline records. Support save/delete only when persistence is implemented.

Insights: explain material changes, potential shortages, overdue receivables and spending patterns with links to supporting records. AI recommendations are reviewable suggestions, not automatic financial actions. Reports include forecast assumptions, source coverage and exportable CSV or print-ready views. Settings include currency, business profile and data controls that actually work.

## Architecture and functionality

Frontend-first implementation: implement real client-side parsing, calculations, scenario comparison and labelled example data. Use a repository/service boundary for later persistence and AI integration. If backend credentials are supplied, implement secure server-side AI calls with structured validated outputs, minimal necessary data, error handling and no exposed secrets. Treat uploaded text as untrusted data, never as instructions. Do not silently substitute canned AI output for a live response. If AI is not configured, keep deterministic tools functional and clearly distinguish them from AI analysis. Do not collect passwords without authentication. Do not pretend browser-only storage is a secure cloud account. Avoid storing sensitive financial records in persistent browser storage by default.

## Legal and trust

Write concise, accurate Privacy and Terms pages covering data collection, financial records, AI processing, providers, retention, user rights, security practices, permitted use, user responsibilities, forecast limitations, intellectual property, commercial terms and contact. Avoid visible dates unless legally required. Do not invent legal entities, governing law, certifications, compliance, encryption claims or retention periods. Confirm required legal and contact details with the owner before launch. Explain that forecasts are informational estimates, not guarantees or regulated financial advice. No movement of funds or automatic financial decisions.

## Production readiness

Use Liquivanta consistently; custom branded favicon; page-specific SEO titles and descriptions, Open Graph, sitemap and robots; canonical domain from confirmed configuration. Remove lorem ipsum, dummy links, fake results, draft/prototype commentary and unfinished marketing sections. Resolve functional limitations instead of concealing them. Use honest access enquiries for unavailable commercial features. Test navigation, mobile layout, forms, upload validation, forecast math, scenario isolation, empty/error states, keyboard access and production build. Provide a concise implementation report listing tested functionality, missing credentials, owner decisions and launch blockers. Never claim AWS approval or production readiness without evidence.
