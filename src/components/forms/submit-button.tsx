"use client";

import { Loader2, Check } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";

export type SubmitState = "idle" | "loading" | "success";

/** §17.2 form submit: loading→success button. */
export function SubmitButton({
  state,
  idleLabel,
  successLabel = "Sent",
  ...props
}: { state: SubmitState; idleLabel: string; successLabel?: string } & Omit<
  ButtonProps,
  "children"
>) {
  return (
    <Button {...props} disabled={state !== "idle"} className="min-w-40">
      {state === "loading" && (
        <>
          <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
          Sending
        </>
      )}
      {state === "success" && (
        <>
          <Check className="h-4 w-4" strokeWidth={2} />
          {successLabel}
        </>
      )}
      {state === "idle" && idleLabel}
    </Button>
  );
}
