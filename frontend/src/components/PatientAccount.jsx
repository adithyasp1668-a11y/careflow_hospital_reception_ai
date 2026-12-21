import React, { useEffect, useState } from "react";

export default function PatientAccount({ profile }) {
  const [email, setEmail] = useState(""),
    [code, setCode] = useState(""),
    [sent, setSent] = useState(false),
    [preview, setPreview] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [wait, setWait] = useState(0);
  useEffect(() => {
    if (wait) {
      const t = setTimeout(() => setWait(wait - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [wait]);
  async function act(action) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api", {
        method: "POST",
        headers: { "X-CareFlow": "grant" },
        body: JSON.stringify({
          action,
          input: action === "request15" ? email : code,
        }),
      });
      const result = await response.json();
      if (result.error) return setError(result.error);
      if (action === "request15") {
        setSent(true);
        setCode("");
        setPreview(result.preview);
        setWait(60);
      } else {
        sessionStorage.removeItem("careflowStaff");
        location.reload();
      }
    } catch {
      setError("Could not connect. Check the local server.");
    } finally {
      setBusy(false);
    }
  }
  const demo = profile.mode === "preview";
  return (
    <section className="account15">
      <div className="accountHead">
        <span>
          {profile.firestore
            ? "Firebase · Firestore " + profile.firestore
            : demo
              ? "Local preview · No email sent"
              : "Email enabled · Test recipient only"}
        </span>
        {profile.email && (
          <button disabled={busy} onClick={() => act("signout15")}>
            Sign out
          </button>
        )}
      </div>
      {profile.email ? (
        <>
          <h2>{profile.name ? profile.name + " · My visits" : "My visits"}</h2>
          {profile.firestore && (
            <p>
              {profile.mailAllowed && !demo
                ? "Test email enabled"
                : "External appointment mail off"}
            </p>
          )}
          <p>
            {profile.email} ·{" "}
            {profile.firestore
              ? "Verified account"
              : demo
                ? "Simulated sign-in"
                : "Email verified"}{" "}
            · One-hour session
          </p>
          {profile.history.length > 0 && (
            <details open>
              <summary>Notification history</summary>
              {profile.history.map((m, i) => (
                <div key={i}>
                  <span>
                    {m.kind}
                    <small>{new Date(m.at).toLocaleString()}</small>
                  </span>
                  <b>{m.state}</b>
                </div>
              ))}
            </details>
          )}
        </>
      ) : (
        <>
          <h2>{sent ? "Enter your six-digit code" : "Patient sign-in"}</h2>
          <p>
            {sent
              ? "Code valid for five minutes · " + email
              : "Sign in before booking to keep your visits separate from the sample appointments below."}
          </p>
          {preview && (
            <p className="code15">
              Preview code <b>{preview}</b>
            </p>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              act(sent ? "verify15" : "request15");
            }}
          >
            {sent ? (
              <input
                aria-label="Verification code"
                autoComplete="one-time-code"
                inputMode="numeric"
                pattern="[0-9]{6}"
                maxLength={6}
                placeholder="Six-digit code"
                value={code}
                required
                onChange={(e) => setCode(e.target.value)}
              />
            ) : (
              <input
                aria-label="Patient email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            )}
            <button className="primary" disabled={busy}>
              {busy
                ? "Please wait…"
                : sent
                  ? "Verify code"
                  : demo
                    ? "Get test code"
                    : "Send email code"}
            </button>
          </form>
          {sent ? (
            <div className="links15">
              <button
                disabled={busy || !!wait}
                onClick={() => act("request15")}
              >
                Resend{wait ? " in " + wait + "s" : ""}
              </button>
              <button
                disabled={busy}
                onClick={() => {
                  setSent(false);
                  setPreview("");
                  setCode("");
                  setError("");
                }}
              >
                Change email
              </button>
            </div>
          ) : (
            <small>
              {demo
                ? "Use a fictional address to try the booking flow."
                : "Requesting a code opts this test inbox into booking updates after verification."}
            </small>
          )}
        </>
      )}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
