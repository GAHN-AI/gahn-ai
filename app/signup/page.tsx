"use client";

import Image from "next/image";

import { EvidenceIcon } from "@/components/brand/WorldIcons";


import Link from "next/link";
import posthog from "posthog-js";
import { Source_Sans_3 } from "next/font/google";
import { useEffect, useState } from "react";
import { startGoogle, signOutAccount } from "@/lib/auth/browser";
import { supabase } from "@/lib/supabaseClient";
import PasswordInput from "@/components/auth/PasswordInput";
import { ArrowLeft, Brain, Layers, ShieldCheck, Trophy } from "lucide-react";

const sourceSans = Source_Sans_3({ subsets: ["latin"] });

const features = [
  {
    Icon: Brain,
    title: "Personalized Learning",
    text: "Preview the instructor and Magic Canvas layout planned for future lessons.",
  },
  {
    Icon: Layers,
    title: "Structured Learning Paths",
    text: "Explore specific lessons, practical exercises, and course outlines.",
  },
  {
    Icon: Trophy,
    title: "Track Your Growth",
    text: "Keep your account ready for future lessons and launch updates.",
  },
];

export default function SignupPage() {
  const [pendingGoogle, setPendingGoogle] = useState(false);
  const [pendingEmailAccount, setPendingEmailAccount] = useState(false);
  const [checkingAccount, setCheckingAccount] = useState(true);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [awaitingVerification, setAwaitingVerification] = useState(false);
  const [pendingEmail, setPendingEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetch("/api/auth/registration", {cache:"no-store"})
      .then(async response => {
        if (!response.ok) throw new Error("Account setup unavailable");
        const data = await response.json();
        if (cancelled) return;
        if (data.registered) window.location.replace("/dashboard");
        else if (data.authenticated && data.requiresEmailVerification) {
          setPendingEmailAccount(true);
          setPendingGoogle(false);
        } else setPendingGoogle(Boolean(data.authenticated));
      }).catch(() => { if (!cancelled) setError("Unable to check account setup. Refresh this page to retry."); })
      .finally(() => { if (!cancelled) setCheckingAccount(false); });
    return () => { cancelled = true; };
  }, []);

  async function finishGoogleSignup() {
    if (loading) return;
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/auth/registration", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({confirmSignup:true})});
      if (!response.ok) throw new Error("Unable to finish signup. Please retry.");
      window.location.replace("/dashboard");
    } catch { setError("Unable to finish signup. Please retry."); setLoading(false); }
  }

  // Email confirmation can finish in another tab. The callback sets shared
  // same-origin cookies; the dashboard broadcasts the completed session so
  // this original signup tab follows without another manual login.
  useEffect(() => {
    if (!awaitingVerification) return;
    let cancelled = false;
    let checking = false;
    async function checkSession() {
      if (cancelled || checking) return;
      checking = true;
      try {
        const response = await fetch("/api/auth/registration", {
          cache: "no-store",
          credentials: "same-origin",
        });
        if (!response.ok) return;
        const status = await response.json();
        if (!cancelled && status.authenticated && status.registered)
          window.location.replace("/dashboard");
      } catch {
        // Allow a retry on focus/visibility or when another tab broadcasts.
      } finally {
        checking = false;
      }
    }
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (event === "SIGNED_IN" && session?.user.email_confirmed_at)
          void checkSession();
      },
    );
    const channel = typeof BroadcastChannel !== "undefined"
      ? new BroadcastChannel("gahn-auth-state")
      : null;
    if (channel) channel.onmessage = (event) => {
      if (event.data?.type === "dashboard-ready") void checkSession();
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === "gahn-auth-ready") void checkSession();
    };
    const onFocus = () => void checkSession();
    const onVisibility = () => {
      if (!document.hidden) void checkSession();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);
    void checkSession();
    return () => {
      cancelled = true;
      subscription.unsubscribe();
      channel?.close();
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [awaitingVerification]);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setTimeout(
      () => setResendCooldown((value) => Math.max(0, value - 1)),
      1000
    );
    return () => window.clearTimeout(timer);
  }, [resendCooldown]);

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading || googleLoading || awaitingVerification || pendingGoogle || checkingAccount) return;
    setError("");
    setMessage("");

    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();

    posthog.capture("signup_attempted", { method: "email" });
    if (!cleanName) { posthog.capture("signup_error", { reason: "name_required" }); return setError("Please enter your full name."); }
    if (!cleanEmail) { posthog.capture("signup_error", { reason: "email_required" }); return setError("Please enter your email address."); }
    if (password.length < 8) { posthog.capture("signup_error", { reason: "password_too_short" }); return setError("Password must be at least 8 characters."); }
    if (password !== confirmPassword) { posthog.capture("signup_error", { reason: "password_mismatch" }); return setError("Passwords do not match."); }

    setLoading(true);

    let signupData: { session: unknown } | null = null;
    let signupError: { code?: string } | null = null;
    try {
      const result = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: { full_name: cleanName },
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      signupData = result.data;
      signupError = result.error;
    } catch {
      posthog.capture("signup_error", { reason: "network_error" });
      setError("Unable to reach the signup service. Please try again.");
      return;
    } finally {
      setLoading(false);
    }

    if (signupError) {
      posthog.capture("signup_error", { reason: signupError.code || "provider_error" });
      setError(
        signupError.code === "over_email_send_rate_limit"
          ? "Too many emails were requested. Please wait a little while before trying again."
          : "We couldn't complete that request. If you already have an account, log in using your original method, including Google."
      );
      return;
    }

    // A session immediately after an email/password signup means Supabase
    // is auto-confirming the email instead of sending the required link.
    // Never treat that session as proof of email ownership.
    if (signupData?.session) {
      try {
        await supabase.auth.signOut({ scope: "local" });
      } catch {
        // The server still gates registration on a valid Auth callback.
      }
      posthog.capture("signup_error", { reason: "email_confirmation_not_enabled" });
      setError("Email verification is temporarily unavailable. Your account has not been activated. Please contact GAHN AI support before trying again.");
      return;
    }

    // Supabase deliberately obscures duplicate registrations. A successful
    // response does not prove an account was created or an email was sent.
    posthog.capture("signup_request_accepted", { method: "email", verification_required: true });
    setPendingEmail(cleanEmail);
    setAwaitingVerification(true);
    setResendCooldown(60);
    setMessage(
      "Verify your email before accessing your dashboard. If this address can be registered, a verification link will arrive in your inbox. Already registered? Log in using your original method."
    );
  }

  async function handleResendVerification() {
    const cleanEmail = pendingEmail;
    if (!cleanEmail || resendCooldown > 0) return;

    setError("");
    setResendLoading(true);

    try {
      const { error: resendError } = await supabase.auth.resend({
        type: "signup",
        email: cleanEmail,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (resendError) {
        setError(
          resendError.status === 429
            ? "Too many email requests. Please wait before trying again."
            : "We couldn't process that request right now. Please try again later."
        );
        return;
      }
    } catch {
      setError("Unable to send the verification email. Please try again.");
      return;
    } finally {
      setResendLoading(false);
    }

    setResendCooldown(60);
    setMessage("If a verification email can be sent to this address, check your inbox and spam folder. Already registered? Go to Log in.");
  }

  async function handleGoogleSignup() {
    if (loading || googleLoading || checkingAccount) return;
    posthog.capture("signup_attempted", { method: "google" });
    setError("");
    setMessage("");
    setGoogleLoading(true);

    try {
      await startGoogle("signup");
    } catch {
      posthog.capture("signup_error", { method: "google", reason: "network_error" });
      setError("Unable to connect to Google signup. Please try again.");
    } finally {
      setGoogleLoading(false);
    }
  }

  return (
    <main id="main-content"
      className={`${sourceSans.className} relative min-h-screen overflow-hidden bg-white px-5 py-8 text-[#0B1739] sm:px-8 sm:py-10`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,#FFFFFF_0%,#FFFFFF_50%,#F5F8FC_50%,#EAF3FF_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-52 -top-52 h-[650px] w-[650px] rounded-full bg-[#EAF3FF]/80"
      />

      <div className="relative mx-auto w-full max-w-6xl">
        <header className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <Image unoptimized width={64} height={64}
              src="/logo/websiteicon.png"
              alt="GAHN AI"
              className="h-11 w-11 rounded-full object-cover"
            />
            <div>
              <p className="text-xl font-extrabold tracking-[-0.025em]">GAHN AI</p>
              <p className="hidden text-[8px] font-bold uppercase tracking-[0.18em] text-black sm:block">
                Global AI Human Helper Network
              </p>
            </div>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-black hover:text-[#1677FF]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back Home
          </Link>
        </header>

        <section className="grid min-h-[calc(100vh-140px)] items-center py-10 sm:py-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10">
          <div className="hidden pr-6 lg:block">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#1677FF]">
              Join Early Access
            </p>
            <h1 className="mt-5 max-w-xl text-5xl font-extrabold leading-[1.04] tracking-[-0.04em]">
              Build your own path with{" "}
              <span className="text-[#1677FF]">GAHN AI.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-black">
              Join early access with a free account. We will email you when the complete AI learning experience launches.
            </p>

            <div className="mt-10 space-y-6">
              {features.map(({ Icon, title, text }) => (
                <div key={title} className="flex gap-4">
                  <div className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-[#EAF3FF] text-[#1677FF]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h2 className="font-bold">{title}</h2>
                    <p className="mt-1 text-sm leading-6 text-black">{text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex items-center gap-2 text-sm font-semibold text-black">
              <ShieldCheck className="h-4 w-4 text-[#1677FF]" />
              Secure signup with email verification and Google authentication.
            </div>
          </div>

          <div className="mx-auto w-full max-w-xl rounded-[1.75rem] border border-[#D7E3F2] bg-white p-6 shadow-[0_24px_70px_rgba(11,23,57,0.10)] sm:p-8 lg:p-10">
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
              Create your account
            </h2>
            <p className="mt-3 text-sm leading-6 text-black sm:text-base">
              GAHN AI is still in development. Create a free account to join early access and receive launch updates. The full AI instructor experience is not ready yet.
            </p>

            {checkingAccount ? <p role="status" className="mt-6">Checking account...</p> : pendingEmailAccount ? (
              <div className="mt-6 space-y-4" role="status">
                <p className="rounded-lg bg-[#FFF5E5] p-4 text-sm leading-6 text-[#775018]">
                  Email verification is required to finish this account.
                  Open the confirmation link sent to your inbox. If you never received
                  a link, contact GAHN AI support to finish account setup.
                </p>
                <Link href="/contact" className="inline-block text-sm font-semibold text-[#1677FF] underline">
                  Contact support
                </Link>
                <button type="button" onClick={() => void signOutAccount().catch(() => setError("Unable to sign out. Please retry."))}
                  className="block text-sm font-semibold text-[#1677FF]">Use another account</button>
                {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
              </div>
            ) : pendingGoogle ? (
              <div className="mt-6">
                <p>This Google account has not completed GAHN AI signup. New users must sign up before logging in. Google already verified your email; choose Complete signup to create your account and open the dashboard.</p>
                {error && <p role="alert" className="mt-4 text-red-600">{error}</p>}
                <button type="button" disabled={loading} onClick={finishGoogleSignup} className="mt-5 w-full rounded-xl bg-[#1677FF] px-5 py-3.5 font-semibold text-white disabled:opacity-60">{loading ? "Creating account..." : "Complete signup with Google"}</button>
                <button type="button" onClick={() => void signOutAccount().catch(() => setError("Unable to sign out. Please retry."))} className="mt-4 text-sm font-semibold text-[#1677FF]">Use another account</button>
              </div>
            ) : <>
            <button
              type="button"
              onClick={handleGoogleSignup}
              disabled={googleLoading || loading || resendLoading}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl border border-[#D7E3F2] bg-white px-5 py-3.5 text-sm font-semibold shadow-sm hover:bg-[#F8FBFF] disabled:opacity-60"
            >
              <Image unoptimized width={1200} height={800} src="/google-logo/google.svg" alt="Google" className="h-5 w-5" />
              {googleLoading ? "Connecting..." : "Sign up with Google"}
            </button>

            <p className="mt-3 text-center text-xs leading-5 text-slate-600">
              If you have used Google to sign in before, use the same Google account to return to your existing profile.
            </p>

            <div className="my-6 flex items-center gap-4 text-xs font-bold uppercase tracking-[0.12em] text-black">
              <div className="h-px flex-1 bg-[#D7E3F2]" />
              Or
              <div className="h-px flex-1 bg-[#D7E3F2]" />
            </div>

            <form onSubmit={handleSignup}>
              <label htmlFor="fullName" className="mb-2 block text-sm font-bold">
                Full name
              </label>
              <input
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                autoComplete="name"
                placeholder="Your full name"
                className="w-full rounded-xl border border-[#D7E3F2] px-4 py-3.5 outline-none focus:border-[#1677FF]"
              />

              <label htmlFor="email" className="mb-2 mt-5 block text-sm font-bold">
                Email address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#D7E3F2] px-4 py-3.5 outline-none focus:border-[#1677FF]"
              />

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="password" className="mb-2 block text-sm font-bold">
                    Password
                  </label>
                  <PasswordInput
                    id="password"
                    label="Password"
                    value={password}
                    onChange={setPassword}
                    autoComplete="new-password"
                    placeholder="8+ characters"
                    className="w-full rounded-xl border border-[#D7E3F2] px-4 py-3.5 outline-none focus:border-[#1677FF]"
                  />
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="mb-2 block text-sm font-bold">
                    Confirm password
                  </label>
                  <PasswordInput
                    id="confirmPassword"
                    label="Confirm password"
                    value={confirmPassword}
                    onChange={setConfirmPassword}
                    autoComplete="new-password"
                    placeholder="Repeat password"
                    className="w-full rounded-xl border border-[#D7E3F2] px-4 py-3.5 outline-none focus:border-[#1677FF]"
                  />
                </div>
              </div>

              {error && (
                <p className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                  {error}
                </p>
              )}

              {message && (
                <p className="mt-5 rounded-xl border border-blue-200 bg-[#F1F7FF] px-4 py-3 text-sm font-medium text-[#0F65E8]">
                  {message}
                </p>
              )}

              {awaitingVerification && (
                <p className="mt-4 text-sm font-medium text-[#0B1739]">
                  Check: <span className="font-bold">{pendingEmail}</span>
                </p>
              )}

              {awaitingVerification && (
                <button
                  type="button"
                  onClick={handleResendVerification}
                  disabled={resendLoading || resendCooldown > 0}
                  className="mt-4 w-full rounded-xl border border-[#D7E3F2] px-5 py-3 text-sm font-semibold text-[#1677FF] disabled:opacity-60"
                >
                  {resendLoading
                    ? "Sending..."
                    : resendCooldown > 0
                      ? `Resend available in ${resendCooldown}s`
                      : "Try sending verification again"}
                </button>
              )}

              {awaitingVerification && (
                <button
                  type="button"
                  onClick={() => {
                    setAwaitingVerification(false);
                    setPendingEmail("");
                    setMessage("");
                    setResendCooldown(0);
                  }}
                  className="mt-3 block w-full text-center text-sm font-semibold text-[#1677FF] hover:underline"
                >
                  Use a different email address
                </button>
              )}

              <button
                type="submit"
                disabled={loading || googleLoading || awaitingVerification}
                className="mt-6 w-full rounded-xl bg-[#1677FF] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#0F65E8] disabled:opacity-60"
              >
                {loading ? "Creating Account..." : awaitingVerification ? "Check your email first" : "Create Account"}
              </button>
            </form>

            </>}
            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-black">
              <EvidenceIcon className="h-4 w-4 text-[#1677FF]" />
              <span>No credit card required for the MVP.</span>
            </div>

            <p className="mt-6 text-center text-sm text-black">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-[#1677FF]">
                Log in
              </Link>
              {" "}with your password or Google.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
