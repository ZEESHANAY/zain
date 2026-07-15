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
import { Label } from "@/components/ui/label";
import { jobOpenings } from "@/content/careers";

const applySchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(6, "Enter a valid phone number"),
  position: z.string().min(1, "Select a position"),
  message: z.string().max(1000).optional(),
});

type ApplyValues = z.infer<typeof applySchema>;

/**
 * §9.6 Apply Now form. Single-step at launch per §9.6 (expandable to
 * multi-step later). No real backend is wired (§15 SMTP/CRM webhook needs
 * a provider the client chooses) — submission is simulated client-side;
 * see PLACEHOLDERS.md.
 */
export function ApplyForm() {
  const [state, setState] = useState<SubmitState>("idle");
  const [resumeName, setResumeName] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ApplyValues>({
    resolver: zodResolver(applySchema),
    defaultValues: { fullName: "", email: "", phone: "", position: "", message: "" },
  });

  async function onSubmit() {
    setState("loading");
    await new Promise((resolve) => setTimeout(resolve, 900));
    setState("success");
  }

  if (state === "success") {
    return (
      <div className="rounded-card border border-line bg-fresh-green-tint p-8 text-center">
        <p className="font-display font-semibold text-fresh-green-deep">
          Application received
        </p>
        <p className="mt-2 text-sm text-ink-soft">
          This is a demo confirmation, no application was actually submitted or stored.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <FloatingField label="Full name" {...register("fullName")} error={errors.fullName?.message} />
      <FloatingField label="Email" type="email" {...register("email")} error={errors.email?.message} />
      <FloatingField label="Phone" type="tel" {...register("phone")} error={errors.phone?.message} />

      <div>
        <Select onValueChange={(value) => setValue("position", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Position applying for" />
          </SelectTrigger>
          <SelectContent>
            {jobOpenings.map((job) => (
              <SelectItem key={job.slug} value={job.slug}>
                {job.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.position && (
          <p className="mt-1.5 text-xs text-maple-red-deep">{errors.position.message}</p>
        )}
      </div>

      <FloatingField label="Message (optional)" as="textarea" {...register("message")} />

      <div>
        <Label htmlFor="resume">Resume</Label>
        <input
          id="resume"
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setResumeName(e.target.files?.[0]?.name ?? null)}
          className="mt-2 block w-full text-sm text-ink-soft file:mr-4 file:rounded-pill file:border-0 file:bg-cream file:px-4 file:py-2 file:text-sm file:font-medium file:text-ink hover:file:bg-fresh-green-tint"
        />
        {resumeName && <p className="mt-1.5 text-xs text-ink-soft">Selected: {resumeName}</p>}
      </div>

      <SubmitButton state={state} idleLabel="Submit application" type="submit" className="w-full" />
    </form>
  );
}
