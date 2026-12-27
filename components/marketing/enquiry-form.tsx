"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label, Select, Textarea } from "@/components/ui/fields";

const categories = [
  "Product enquiry",
  "Pricing and plans",
  "Access request",
  "Partnership",
  "Support",
  "Other",
] as const;

type EnquiryFormProps = {
  defaultCategory?: (typeof categories)[number];
  defaultPlan?: string;
  submitLabel?: string;
};

type FormState = {
  name: string;
  email: string;
  company: string;
  category: string;
  message: string;
  website: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  category: "Product enquiry",
  message: "",
  website: "",
};

export function EnquiryForm({
  defaultCategory = "Product enquiry",
  defaultPlan,
  submitLabel = "Send enquiry",
}: EnquiryFormProps) {
  const [form, setForm] = useState<FormState>({
    ...initialState,
    category: defaultCategory,
    message: defaultPlan ? `I would like to enquire about the ${defaultPlan} plan.` : "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  function validate(values: FormState) {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (values.name.trim().length < 2) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter a valid business email.";
    if (values.company.trim().length < 2) next.company = "Enter your company name.";
    if (!values.category) next.category = "Choose an enquiry category.";
    if (values.message.trim().length < 20) next.message = "Add a message of at least 20 characters.";
    return next;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = (await response.json()) as { error?: string; ok?: boolean };

      if (!response.ok) {
        setStatus("error");
        setStatusMessage(
          response.status === 503
            ? "The enquiry could not be delivered because email sending is not configured yet. Please try again after the site owner completes email setup."
            : payload.error ?? "The enquiry could not be delivered. Check your connection and try again.",
        );
        return;
      }

      setStatus("success");
      setStatusMessage("Your enquiry has been sent. We will reply using the email address you provided.");
      setForm({ ...initialState, category: defaultCategory });
    } catch {
      setStatus("error");
      setStatusMessage("The enquiry could not be delivered. Check your connection and try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="hidden" aria-hidden="true">
        <Label htmlFor="website">Website</Label>
        <Input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(event) => setForm((current) => ({ ...current, website: event.target.value }))}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            value={form.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
          />
          <FieldError id="name-error" message={errors.name} />
        </div>
        <div>
          <Label htmlFor="email">Business email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
          />
          <FieldError id="email-error" message={errors.email} />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="company">Company</Label>
          <Input
            id="company"
            name="company"
            autoComplete="organization"
            value={form.company}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "company-error" : undefined}
            onChange={(event) => setForm((current) => ({ ...current, company: event.target.value }))}
          />
          <FieldError id="company-error" message={errors.company} />
        </div>
        <div>
          <Label htmlFor="category">Enquiry category</Label>
          <Select
            id="category"
            name="category"
            value={form.category}
            onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </Select>
        </div>
      </div>
      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          value={form.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : "message-help"}
          onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
        />
        <p id="message-help" className="mt-1.5 text-xs text-muted">
          Do not include bank statements, account numbers or other sensitive financial documents in this form.
        </p>
        <FieldError id="message-error" message={errors.message} />
      </div>
      <Button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : submitLabel}
      </Button>
      {status === "success" ? (
        <p className="text-sm text-mint" role="status">
          {statusMessage}
        </p>
      ) : null}
      {status === "error" ? (
        <p className="text-sm text-coral" role="alert">
          {statusMessage}
        </p>
      ) : null}
    </form>
  );
}
