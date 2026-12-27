"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What does Liquivanta actually do?",
    answer:
      "Liquivanta turns existing financial records into forward-looking cash flow forecasts. It helps you see upcoming obligations, potential funding gaps and the effect of decisions such as delayed collections or extra hiring.",
  },
  {
    question: "Is this an accounting or bookkeeping product?",
    answer:
      "No. Liquivanta is not a ledger, bank, lender or payment processor. It uses the records you already have to forecast cash and explain liquidity risk.",
  },
  {
    question: "How is AI used?",
    answer:
      "AI-powered analysis can help interpret uploaded records, suggest categories, identify recurring patterns and explain scenarios. Numerical forecasts are calculated from explicit balances, dates and assumptions rather than invented by a language model.",
  },
  {
    question: "Do you connect directly to bank accounts?",
    answer:
      "The current product works from records you upload, such as bank CSVs, invoice exports and obligation lists. Automatic bank connections are not offered unless they are implemented.",
  },
  {
    question: "Are forecasts guaranteed?",
    answer:
      "No. Forecasts are informational estimates based on the records and assumptions you provide. They are not guarantees of future cash outcomes and they are not regulated financial advice.",
  },
  {
    question: "Where is workspace data stored?",
    answer:
      "The current workspace keeps records in the browser session so you can explore the product without creating a cloud account. It is not a secure hosted account, and clearing the session removes the data.",
  },
];

export function FaqList() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border rounded-[16px] border border-border bg-surface">
      {faqs.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-text"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? null : index)}
              >
                {item.question}
                <span className="text-mint">{expanded ? "–" : "+"}</span>
              </button>
            </h3>
            {expanded ? <p className="px-5 pb-5 text-sm leading-6 text-secondary">{item.answer}</p> : null}
          </div>
        );
      })}
    </div>
  );
}
