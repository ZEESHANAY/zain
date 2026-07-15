"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FloatingField } from "./floating-field";
import { SubmitButton, type SubmitState } from "./submit-button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { inquiryTypes } from "@/content/site";

const contactSchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  inquiryType: z.string().min(1, "Select an inquiry type"),
  message: z.string().min(10, "Tell us a little more (10 characters minimum)"),
});

type ContactValues = z.infer<typeof contactSchema>;

/**
 * §9.7 Contact form, routed by inquiry type. Floating labels, animated
 * focus, shake-on-error, loading→success (§17.2). No real backend wired
 * (§15 SMTP/CRM webhook needs a provider the client chooses) — submission
 * is simulated client-side; see PLACEHOLDERS.md.
 */
export function ContactForm({ defaultInquiryType }: { defaultInquiryType?: string }) {
  const [state, setState] = useState<SubmitState>("idle");
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      message: "",
      inquiryType: inquiryTypes.some((t) => t.value === defaultInquiryType)
        ? defaultInquiryType
        : "",
    },
  });

  async function onSubmit() {
    setState("loading");
    await new Promise((resolve) => setTimeout(resolve, 900));
    setState("success");
  }

  if (state === "success") {
    return (
      <div className="rounded-card border border-line bg-fresh-green-tint p-8 text-center">
        <p className="font-display font-semibold text-fresh-green-deep">Message sent</p>
        <p className="mt-2 text-sm text-ink-soft">
          This is a demo confirmation, no message was actually submitted or stored.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <FloatingField label="Full name" {...register("fullName")} error={errors.fullName?.message} />
      <FloatingField label="Email" type="email" {...register("email")} error={errors.email?.message} />

      <div>
        <Select
          defaultValue={
            inquiryTypes.some((t) => t.value === defaultInquiryType) ? defaultInquiryType : undefined
          }
          onValueChange={(value) => setValue("inquiryType", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Inquiry type" />
          </SelectTrigger>
          <SelectContent>
            {inquiryTypes.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.inquiryType && (
          <p className="mt-1.5 text-xs text-maple-red-deep">{errors.inquiryType.message}</p>
        )}
      </div>

      <FloatingField label="Message" as="textarea" {...register("message")} error={errors.message?.message} />

      <SubmitButton state={state} idleLabel="Send message" type="submit" className="w-full" />
    </form>
  );
}
