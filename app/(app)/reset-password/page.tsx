"use client";

import { Suspense, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff, Loader2 } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { Field, TextInput } from "@/components/ui/Field";
import { describeError } from "@/components/ui/Toast";
import { api } from "@/lib/api";

function ResetPasswordForm() {
  const params = useSearchParams();
  const router = useRouter();
  const token = params.get("token") ?? "";
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setError(null);
    if (!token) {
      setError("This reset link is missing its token. Request a new password reset link.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }
    setBusy(true);
    try {
      await api.resetPassword(token, password);
      setSuccess(true);
    } catch (caught) {
      setError(describeError(caught, "We couldn't reset your password. Request a new link and try again."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="app-bg flex min-h-dvh items-center justify-center px-4 py-12 sm:px-6">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <Logo />
          <p className="mt-3 text-[10.5px] font-medium uppercase tracking-[0.28em] text-vg-accent-text">Account security</p>
        </div>
        <section className="rounded-card border border-vg-border bg-vg-surface-2 p-6 sm:p-8">
          {success ? (
            <>
              <CheckCircle2 className="mb-4 h-8 w-8 text-vg-success" aria-hidden />
              <h1 className="text-2xl font-semibold tracking-tight text-vg-white">Password updated</h1>
              <p className="mt-2 text-sm leading-relaxed text-vg-text-muted">Your password has been changed. Sign in with your new password.</p>
              <Button type="button" size="lg" className="mt-7 w-full" onClick={() => router.push("/login")}>Continue to sign in <ArrowRight className="h-4 w-4" aria-hidden /></Button>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-semibold tracking-tight text-vg-white">Create a new password</h1>
              <p className="mt-2 text-sm leading-relaxed text-vg-text-muted">Choose a strong password you haven't used for this account before.</p>
              <form onSubmit={onSubmit} className="mt-8 space-y-5">
                <Field label="New password" required hint="At least 8 characters.">
                  <div className="relative">
                    <TextInput type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" minLength={8} required className="pr-12" />
                    <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword} className="absolute inset-y-0 right-0 grid w-11 place-items-center text-vg-text-muted hover:text-vg-white">
                      {showPassword ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
                    </button>
                  </div>
                </Field>
                <Field label="Confirm new password" required>
                  <div className="relative">
                    <TextInput type={showConfirm ? "text" : "password"} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} autoComplete="new-password" minLength={8} required className="pr-12" />
                    <button type="button" onClick={() => setShowConfirm((value) => !value)} aria-label={showConfirm ? "Hide password" : "Show password"} aria-pressed={showConfirm} className="absolute inset-y-0 right-0 grid w-11 place-items-center text-vg-text-muted hover:text-vg-white">
                      {showConfirm ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
                    </button>
                  </div>
                </Field>
                {error && <p role="alert" className="flex items-start gap-2 rounded-control border border-vg-error bg-vg-error/12 px-4 py-3 text-sm text-vg-error"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /><span>{error}</span></p>}
                <Button type="submit" size="lg" className="w-full" disabled={busy || !token}>
                  {busy ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Updating password…</> : <>Update password <ArrowRight className="h-4 w-4" aria-hidden /></>}
                </Button>
              </form>
            </>
          )}
          {!success && <Link href="/login" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-vg-accent-text hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> Back to sign in</Link>}
        </section>
        <p className="mt-8 text-center text-xs text-vg-text-muted">Powered by Visionary Gene</p>
      </div>
    </main>
  );
}

export default function ResetPasswordPage() {
  return <Suspense fallback={<main className="app-bg min-h-dvh" />}><ResetPasswordForm /></Suspense>;
}
