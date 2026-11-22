"use client";

import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

// --- HELPER COMPONENTS (ICONS) ---

// Google's own mark keeps its official colours (third-party brand asset).
const GoogleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 48 48" aria-hidden>
    <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s12-5.373 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-2.641-.21-5.236-.611-7.743z" />
    <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
    <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
    <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.022 35.026 44 30.038 44 24c0-2.641-.21-5.236-.611-7.743z" />
  </svg>
);

// --- TYPE DEFINITIONS ---

interface SignInPageProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Rendered above the title (e.g. a logo). */
  brand?: React.ReactNode;
  /** Right-hand showcase panel (hidden below md). */
  showcase?: React.ReactNode;
  /** Label on the submit button. Default "Sign in". */
  submitLabel?: string;
  /** Text before the footer link. */
  footerPrompt?: string;
  /** Footer link label. */
  footerLinkLabel?: string;
  /** Show the "keep me signed in / reset password" row. Default true. */
  showRemember?: boolean;
  onSignIn?: (event: React.FormEvent<HTMLFormElement>) => void;
  onGoogleSignIn?: () => void;
  onResetPassword?: () => void;
  onCreateAccount?: () => void;
}

// --- SUB-COMPONENTS ---

const InputWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="mt-1.5 rounded-2xl border border-border bg-card transition-colors focus-within:border-brand-blue focus-within:ring-4 focus-within:ring-brand-blue/15">
    {children}
  </div>
);

// --- MAIN COMPONENT ---

export const SignInPage: React.FC<SignInPageProps> = ({
  title = "Welcome back",
  description,
  brand,
  showcase,
  submitLabel = "Sign in",
  footerPrompt = "New to SuperVM?",
  footerLinkLabel = "Create an account",
  showRemember = true,
  onSignIn,
  onGoogleSignIn,
  onResetPassword,
  onCreateAccount,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex min-h-[100dvh] w-full flex-col md:flex-row">
      {/* Left column: form */}
      <section className="flex flex-1 items-center justify-center px-5 py-10 sm:p-8">
        <div className="w-full max-w-md">
          <div className="flex flex-col gap-6">
            {brand && <div className="animate-element">{brand}</div>}
            <h1 className="animate-element animate-delay-100 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-5xl">
              {title}
            </h1>
            {description && <p className="animate-element animate-delay-200 text-pretty text-muted-foreground">{description}</p>}

            <form className="space-y-5" onSubmit={onSignIn}>
              <div className="animate-element animate-delay-300">
                <label htmlFor="auth-email" className="text-sm font-medium text-foreground">
                  School or personal email
                </label>
                <InputWrapper>
                  <input
                    id="auth-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@school.edu"
                    className="w-full rounded-2xl bg-transparent p-4 text-sm placeholder:text-muted-foreground focus:outline-none"
                  />
                </InputWrapper>
              </div>

              <div className="animate-element animate-delay-400">
                <label htmlFor="auth-password" className="text-sm font-medium text-foreground">
                  Password
                </label>
                <InputWrapper>
                  <div className="relative">
                    <input
                      id="auth-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete={showRemember ? "current-password" : "new-password"}
                      placeholder="Your password"
                      className="w-full rounded-2xl bg-transparent p-4 pr-12 text-sm placeholder:text-muted-foreground focus:outline-none"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-3 flex items-center rounded-lg text-muted-foreground transition-colors hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-brand-blue"
                    >
                      {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                    </button>
                  </div>
                </InputWrapper>
              </div>

              {showRemember && (
                <div className="animate-element animate-delay-500 flex items-center justify-between text-sm">
                  <label className="flex cursor-pointer items-center gap-3">
                    <input type="checkbox" name="rememberMe" className="custom-checkbox" />
                    <span className="text-foreground/90">Keep me signed in</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => onResetPassword?.()}
                    className="font-medium text-brand-blue underline-offset-4 transition-colors hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              <button
                type="submit"
                className="animate-element animate-delay-600 w-full rounded-full bg-brand-yellow py-4 font-semibold text-brand-navy shadow-[0_10px_30px_-12px_rgba(242,183,5,0.8)] transition-colors hover:bg-brand-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
              >
                {submitLabel}
              </button>
            </form>

            <div className="animate-element animate-delay-700 relative flex items-center justify-center">
              <span className="w-full border-t border-border" />
              <span className="absolute bg-background px-4 text-sm text-muted-foreground">or</span>
            </div>

            <button
              type="button"
              onClick={onGoogleSignIn}
              className="animate-element animate-delay-800 flex w-full items-center justify-center gap-3 rounded-full border border-border bg-card py-4 font-medium text-foreground transition-colors hover:border-brand-blue/40 hover:bg-brand-ice focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              <GoogleIcon />
              Continue with Google
            </button>

            <p className="animate-element animate-delay-900 text-center text-sm text-muted-foreground">
              {footerPrompt}{" "}
              <button
                type="button"
                onClick={() => onCreateAccount?.()}
                className="font-semibold text-brand-blue underline-offset-4 hover:underline"
              >
                {footerLinkLabel}
              </button>
            </p>
          </div>
        </div>
      </section>

      {/* Right column: showcase */}
      {showcase && (
        <section className="relative hidden flex-1 p-4 md:block">
          <div className="animate-slide-right animate-delay-300 absolute inset-4 overflow-hidden rounded-3xl">{showcase}</div>
        </section>
      )}
    </div>
  );
};
