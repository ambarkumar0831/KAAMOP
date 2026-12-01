import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Briefcase,
  HardHat,
  Check,
  Eye,
  EyeOff,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { useAuth, type Role } from "@/lib/auth";

type AuthSearch = { mode: "login" | "register"; role: Role };

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>): AuthSearch => ({
    mode: search.mode === "register" ? "register" : "login",
    role: search.role === "worker" ? "worker" : "customer",
  }),
  head: () => ({
    meta: [{ title: "Kaamop — Login or Create your account" }],
  }),
  component: AuthPage,
});

function GoogleIcon() {
  return (
    <svg className="size-5" viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.26-1.28-5.26-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.04 11.04 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.42-2.7 5.39-5.27 5.68.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
    </svg>
  );
}

function AuthPage() {
  const { mode, role } = Route.useSearch();
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const isRegister = mode === "register";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  function switchMode(next: "login" | "register") {
    setError("");
    setNotice("");
    navigate({ to: "/auth", search: { mode: next, role } });
  }

  function setRole(r: Role) {
    setError("");
    setNotice("");
    navigate({ to: "/auth", search: { mode, role: r } });
  }

  function socialSignIn(provider: "Google" | "GitHub") {
    setError("");
    setNotice("");
    const demo =
      provider === "Google"
        ? { name: "Aarav Sharma", email: "aarav.google@kaamop.app" }
        : { name: "Dev Kumar", email: "dev.github@kaamop.app" };
    signIn({ ...demo, role });
    navigate({ to: "/" });
  }

  function handleForgot() {
    setError("");
    setNotice("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter your email address above and we'll send a reset link.");
      return;
    }
    setNotice(`Password reset link sent to ${email}. Check your inbox.`);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setNotice("");

    if (isRegister) {
      if (name.trim().length < 2) {
        setError("Please enter your full name.");
        return;
      }
      if (!/^[6-9]\d{9}$/.test(phone)) {
        setError("Enter a valid 10-digit mobile number starting 6–9.");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError("Please enter a valid email address.");
        return;
      }
      if (password.length < 8) {
        setError("Password must be at least 8 characters.");
        return;
      }
      if (password !== confirm) {
        setError("Passwords do not match.");
        return;
      }
      signIn({ name: name.trim(), email, phone, role });
    } else {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError("Please enter a valid email address.");
        return;
      }
      if (password.length < 8) {
        setError("Password must be at least 8 characters.");
        return;
      }
      signIn({ email, role });
    }

    navigate({ to: "/" });
  }

  const label = isRegister
    ? `Create ${role} account`
    : "Login securely";

  return (
    <div className="min-h-screen bg-background px-4 py-6 font-sans sm:px-6">
      <div className="mx-auto w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-teal"
        >
          <ArrowLeft className="size-4" /> Back to home
        </Link>

        <div className="mt-8 flex justify-center">
          <Logo />
        </div>

        {/* Mode tabs */}
        <div className="mt-8 grid grid-cols-2 gap-1.5 rounded-full bg-sky p-1.5">
          {(["login", "register"] as const).map((m) => (
            <button
              key={m}
              onClick={() => switchMode(m)}
              className={`rounded-full py-3 text-base font-bold capitalize transition-all ${
                mode === m
                  ? "bg-card text-navy shadow"
                  : "text-muted-foreground hover:text-navy"
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Social login — login mode only */}
        {!isRegister && (
          <>
            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={() => socialSignIn("Google")}
                className="flex w-full items-center justify-center gap-3 rounded-full border border-border bg-card py-3.5 text-base font-bold text-navy hover:bg-sky"
              >
                <GoogleIcon />
                Continue with Google
              </button>
              <button
                type="button"
                onClick={() => socialSignIn("GitHub")}
                className="flex w-full items-center justify-center gap-3 rounded-full bg-sky py-3.5 text-base font-bold text-navy hover:bg-sky/70"
              >
                <GithubIcon />
                Continue with GitHub
              </button>
            </div>

            {/* Divider */}
            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-border" />
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Or use email
              </span>
              <div className="h-px flex-1 bg-border" />
            </div>
          </>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Role selector — register only */}
          {isRegister && (
            <div className="grid grid-cols-2 gap-3">
              {([
                { key: "customer" as Role, label: "Customer", sub: "Book or hire", Icon: Briefcase },
                { key: "worker" as Role, label: "Worker", sub: "Find work", Icon: HardHat },
              ]).map(({ key, label, sub, Icon }) => {
                const active = role === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setRole(key)}
                    className={`relative rounded-2xl border-2 p-4 text-left transition-all ${
                      active
                        ? "border-teal bg-teal/10"
                        : "border-border bg-card hover:border-teal/50"
                    }`}
                  >
                    {active && (
                      <span className="absolute right-3 top-3 grid size-6 place-items-center rounded-full bg-teal text-primary-foreground">
                        <Check className="size-3.5" />
                      </span>
                    )}
                    <Icon
                      className={`size-8 ${active ? "text-teal" : "text-muted-foreground"}`}
                    />
                    <div className="mt-3 text-lg font-extrabold text-navy">{label}</div>
                    <div className="text-sm font-medium text-muted-foreground">{sub}</div>
                  </button>
                );
              })}
            </div>
          )}

          {isRegister && (
            <Field label="Full name">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                autoComplete="name"
                className="input"
              />
            </Field>
          )}

          {isRegister && (
            <Field label="Phone number">
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                inputMode="numeric"
                placeholder="+91 98765 43210"
                autoComplete="tel"
                className="input"
              />
            </Field>
          )}

          <Field label="Email address">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              className="input"
            />
          </Field>

          <Field label="Password">
            <div className="relative">
              <input
                type={showPwd ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isRegister ? "At least 8 characters" : "Your password"}
                autoComplete={isRegister ? "new-password" : "current-password"}
                className="input pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
                aria-label={showPwd ? "Hide password" : "Show password"}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-navy"
              >
                {showPwd ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
              </button>
            </div>
          </Field>

          {isRegister ? (
            <Field label="Confirm password">
              <div className="relative">
                <input
                  type={showConfirm ? "text" : "password"}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                  className="input pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((v) => !v)}
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-navy"
                >
                  {showConfirm ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                </button>
              </div>
            </Field>
          ) : (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleForgot}
                className="text-sm font-bold text-teal hover:underline"
              >
                Forgot password?
              </button>
            </div>
          )}

          {error && <p className="text-sm font-semibold text-destructive">{error}</p>}
          {notice && (
            <p className="rounded-2xl bg-teal/10 px-4 py-3 text-sm font-semibold text-teal">
              {notice}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-navy py-4 text-lg font-extrabold text-primary-foreground shadow-lg hover:bg-navy/90"
          >
            {label}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          {isRegister ? "Already have an account?" : "New to Kaamop?"}{" "}
          <button
            onClick={() => switchMode(isRegister ? "login" : "register")}
            className="font-bold text-teal hover:underline"
          >
            {isRegister ? "Login" : "Create one"}
          </button>
        </p>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-base font-bold text-navy">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}
