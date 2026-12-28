# Liquivanta

AI-powered cash flow forecasting and financial intelligence for businesses.

Liquivanta turns existing financial records into forward-looking cash forecasts, liquidity risk signals and scenario comparisons. It is not an accounting ledger, bank or payment processor.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Copy `.env.example` to `.env.local` and set confirmed values.

- `NEXT_PUBLIC_SITE_URL` — canonical site URL
- `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` — required for contact and access enquiries to be delivered
- `CONTACT_TO_EMAIL` — enquiry recipient; defaults to `james@liquivanta.com`
- `AI_API_KEY`, `AI_API_URL`, `AI_MODEL` — optional; without them, deterministic forecasts remain available and AI analysis reports that it is not configured

If email credentials are missing, the contact form returns an error. It does not simulate a successful send.

## Product notes

- Public pricing rates stay unpublished until the owner approves them. Plan CTAs open an enquiry flow.
- The workspace is a browser-session experience. It is not a cloud account and does not collect passwords.
- Numerical forecasts are calculated from opening balance, expected inflows and expected outflows.
- Example data is labelled and is not a customer result.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```
