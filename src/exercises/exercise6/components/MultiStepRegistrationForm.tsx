import { useId, useMemo, useState, type FormEvent } from "react";

type Step = 1 | 2 | 3;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateStep1(fullName: string, email: string): string | null {
  if (!fullName.trim()) return "Full name is required.";
  if (fullName.trim().length < 2) return "Full name must be at least 2 characters.";
  if (!email.trim()) return "Email is required.";
  if (!EMAIL_RE.test(email.trim())) return "Enter a valid email address.";
  return null;
}

function validateStep2(password: string, confirm: string): string | null {
  if (!password) return "Password is required.";
  if (password.length < 8) return "Password must be at least 8 characters.";
  if (password !== confirm) return "Passwords do not match.";
  return null;
}

function validateStep3(acceptedTerms: boolean): string | null {
  if (!acceptedTerms) return "You must accept the terms to continue.";
  return null;
}

export function MultiStepRegistrationForm() {
  const formId = useId();
  const errorId = `${formId}-errors`;
  const [step, setStep] = useState<Step>(1);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const nameFieldId = `${formId}-fullName`;
  const emailFieldId = `${formId}-email`;
  const passwordFieldId = `${formId}-password`;
  const confirmFieldId = `${formId}-confirmPassword`;
  const termsId = `${formId}-terms`;

  const step1Invalid = useMemo(() => validateStep1(fullName, email), [fullName, email]);
  const step2Invalid = useMemo(
    () => validateStep2(password, confirmPassword),
    [password, confirmPassword],
  );
  const step3Invalid = useMemo(() => validateStep3(acceptedTerms), [acceptedTerms]);

  function clearTransientErrors() {
    setSubmitError(null);
  }

  function goNextFromStep1() {
    clearTransientErrors();
    const msg = validateStep1(fullName, email);
    if (msg) {
      setError(msg);
      return;
    }
    setError(null);
    setStep(2);
  }

  function goNextFromStep2() {
    clearTransientErrors();
    const msg = validateStep2(password, confirmPassword);
    if (msg) {
      setError(msg);
      return;
    }
    setError(null);
    setStep(3);
  }

  function goBack() {
    clearTransientErrors();
    setError(null);
    setStep((s) => (s === 3 ? 2 : 1));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    clearTransientErrors();
    const msg = validateStep3(acceptedTerms);
    if (msg) {
      setError(msg);
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      await new Promise<void>((resolve, reject) => {
        setTimeout(() => {
          if (email.toLowerCase().includes("fail")) {
            reject(new Error("Registration could not be completed. Try again."));
          } else {
            resolve();
          }
        }, 400);
      });
      setSuccess(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <section
        aria-labelledby={`${formId}-success-heading`}
        data-testid="registration-success"
        role="status"
        aria-live="polite"
      >
        <h2 id={`${formId}-success-heading`}>You are registered</h2>
        <p>Welcome, {fullName.trim()}. A confirmation was sent to {email.trim()}.</p>
      </section>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-describedby={error || submitError ? errorId : undefined}>
      <ol aria-label="Registration progress" style={{ paddingLeft: "1.25rem" }}>
        <li aria-current={step === 1 ? "step" : undefined}>Account details</li>
        <li aria-current={step === 2 ? "step" : undefined}>Security</li>
        <li aria-current={step === 3 ? "step" : undefined}>Review</li>
      </ol>

      <div
        id={errorId}
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
        data-testid="form-errors"
        style={{ minHeight: "1.25rem", color: "#b00020", marginBottom: "0.75rem" }}
      >
        {error ?? submitError}
      </div>

      {step === 1 && (
        <fieldset>
          <legend>Step 1: Account details</legend>
          <div style={{ marginBottom: "0.75rem" }}>
            <label htmlFor={nameFieldId}>Full name</label>
            <input
              id={nameFieldId}
              name="fullName"
              type="text"
              autoComplete="name"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (error) setError(null);
              }}
              aria-invalid={step1Invalid !== null && fullName.length > 0 ? true : undefined}
              aria-required="true"
            />
          </div>
          <div style={{ marginBottom: "0.75rem" }}>
            <label htmlFor={emailFieldId}>Email</label>
            <input
              id={emailFieldId}
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(null);
              }}
              aria-invalid={step1Invalid !== null && email.length > 0 ? true : undefined}
              aria-required="true"
            />
          </div>
          <button type="button" onClick={goNextFromStep1}>
            Continue
          </button>
        </fieldset>
      )}

      {step === 2 && (
        <fieldset>
          <legend>Step 2: Security</legend>
          <div style={{ marginBottom: "0.75rem" }}>
            <label htmlFor={passwordFieldId}>Password</label>
            <input
              id={passwordFieldId}
              name="password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError(null);
              }}
              aria-invalid={step2Invalid !== null && password.length > 0 ? true : undefined}
              aria-required="true"
            />
          </div>
          <div style={{ marginBottom: "0.75rem" }}>
            <label htmlFor={confirmFieldId}>Confirm password</label>
            <input
              id={confirmFieldId}
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (error) setError(null);
              }}
              aria-invalid={step2Invalid !== null && confirmPassword.length > 0 ? true : undefined}
              aria-required="true"
            />
          </div>
          <button type="button" onClick={goBack}>
            Back
          </button>
          <button type="button" onClick={goNextFromStep2}>
            Continue
          </button>
        </fieldset>
      )}

      {step === 3 && (
        <fieldset>
          <legend>Step 3: Review</legend>
          <p>
            {fullName} — {email}
          </p>
          <div style={{ marginBottom: "0.75rem" }}>
            <input
              id={termsId}
              name="terms"
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => {
                setAcceptedTerms(e.target.checked);
                if (error) setError(null);
              }}
              aria-invalid={step3Invalid !== null && !acceptedTerms ? true : undefined}
              aria-required="true"
            />
            <label htmlFor={termsId}>I accept the terms and privacy policy</label>
          </div>
          <button type="button" onClick={goBack}>
            Back
          </button>
          <button type="submit" disabled={submitting}>
            {submitting ? "Submitting…" : "Create account"}
          </button>
        </fieldset>
      )}
    </form>
  );
}
