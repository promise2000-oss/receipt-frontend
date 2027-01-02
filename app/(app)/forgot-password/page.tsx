"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { Field, TextInput } from "@/components/ui/Field";
import { describeError } from "@/components/ui/Toast";
import { api } from "@/lib/api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      const result = await api.requestPasswordReset(email);
      setMessage(result.message);
    } catch (caught) {
      setError(describeError(caught, "We couldn't request a reset link. Please try again."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="app-bg flex min-h-dvh items-center justify-center px-4 py-12 sm:px-6">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <Logo />
          <p className="mt-3 text-[10.5px] font-medium uppercase tracking-[0.28em] text-vg-accent-text">
            Account recovery
          </p>
        </div>
        <section className="rounded-card border border-vg-border bg-vg-surface-2 p-6 sm:p-8">
          <h1 className="text-2xl font-semibold tracking-tight text-vg-white">Forgot your password?</h1>
          <p className="mt-2 text-sm leading-relaxed text-vg-text-muted">
            Enter the email address linked to your Folio account. We'll send you a secure reset link.
          </p>

          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <Field label="Work email" required>
              <TextInput
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@yourbusiness.com"
                autoComplete="email"
                autoFocus
                required
              />
            </Field>

            {message && (
              <p role="status" className="flex items-start gap-2 rounded-control border border-vg-success bg-vg-success/10 px-4 py-3 text-sm text-vg-success">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span>{message}</span>
              </p>
            )}
            {error && (
              <p role="alert" className="flex items-start gap-2 rounded-control border border-vg-error bg-vg-error/12 px-4 py-3 text-sm text-vg-error">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span>{error}</span>
              </p>
            )}

            <Button type="submit" size="lg" className="w-full" disabled={busy}>
              {busy ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending link…</> : <>Send reset link <ArrowRight className="h-4 w-4" aria-hidden /></>}
            </Button>
          </form>

          <Link href="/login" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-vg-accent-text hover:underline">
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to sign in
          </Link>
        </section>
        <p className="mt-8 text-center text-xs text-vg-text-muted">Powered by Visionary Gene</p>
      </div>
    </main>
  );
}
