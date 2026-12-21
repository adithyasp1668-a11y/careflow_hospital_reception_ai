import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
  signOut,
  setPersistence,
  inMemoryPersistence,
} from "firebase/auth";
const root = createRoot(document.getElementById("entry"));
async function request(action, input) {
  const response = await fetch("/api", {
    method: "POST",
    headers: { "X-CareFlow": "grant" },
    body: JSON.stringify({ action, input }),
  });
  if (!response.ok) throw Error();
  const result = await response.json();
  if (result.error) throw new Error(result.error);
  return result;
}
function Login({ auth, mode }) {
  const [step, set] = useState("login"),
    [msg, show] = useState(""),
    [busy, working] = useState(false),
    [email, change] = useState("");
  const create = step === "create",
    reset = step === "reset",
    code = step === "code";
  async function run(kind, form) {
    working(true);
    show("");
    try {
      let result;
      if (!auth) {
        if (code && kind !== "resend")
          await request("verify15", form.pin.value);
        else {
          result = await request("request15", email);
          set("code");
          show(
            result.preview
              ? "Demo code · " + result.preview
              : "Check your inbox. The code expires in five minutes.",
          );
          return;
        }
      } else {
        if (reset) {
          await sendPasswordResetEmail(auth, email);
          set("login");
          show("Check your inbox for a reset link.");
          return;
        }
        const { user } = await (kind === "google"
          ? signInWithPopup(auth, new GoogleAuthProvider())
          : create
            ? createUserWithEmailAndPassword(auth, email, form.secret.value)
            : signInWithEmailAndPassword(auth, email, form.secret.value));
        if (create)
          await updateProfile(user, { displayName: form.full.value.trim() });
        if (!user.emailVerified) {
          await sendEmailVerification(user);
          set("login");
          show("Verify the link in your inbox, then sign in again.");
          return;
        }
        await request("firebase16", await user.getIdToken(true));
      }
      sessionStorage.removeItem("careflowStaff");
      location.reload();
    } catch (e) {
      show(
        auth
          ? e.code
            ? "Firebase · " + e.code.replace("auth/", "").replaceAll("-", " ")
            : "Could not open patient records. Check Firebase setup."
          : e.message || "Connection failed.",
      );
    } finally {
      if (auth) await signOut(auth);
      working(false);
    }
  }
  function switchTo(v) {
    show("");
    set(v);
  }
  return (
    <article>
      <aside>
        <b>✳ CareFlow</b>
        <h1>
          Welcome to
          <br />
          <em>Lotus Hospital.</em>
        </h1>
        <p>
          Plan your visit, speak with Mira and follow your place in the queue.
        </p>
        <svg viewBox="0 0 300 135" aria-hidden="true">
          {Array.from({ length: 42 }, (_, i) => (
            <ellipse
              key={i}
              cx={63 + i * 4.3}
              cy={68 + 24 * Math.sin(i / 7)}
              rx="57"
              ry="28"
              transform={
                "rotate(" +
                i * 4 +
                " " +
                (63 + i * 4.3) +
                " " +
                (68 + 24 * Math.sin(i / 7)) +
                ")"
              }
              fill="none"
              stroke="#cef8df"
              opacity=".65"
            />
          ))}
        </svg>
      </aside>
      <section>
        <small>
          PATIENT PORTAL ·{" "}
          {auth ? "FIREBASE" : mode === "smtp" ? "EMAIL CODE" : "LOCAL DEMO"}
        </small>
        <h2>
          {reset
            ? "Reset password"
            : create
              ? "Create account"
              : code
                ? "Check your email"
                : "Sign in"}
        </h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run("submit", e.currentTarget);
          }}
        >
          {create && (
            <label>
              Full name
              <input name="full" autoComplete="name" maxLength={80} required />
            </label>
          )}
          <label>
            Email address
            <input
              type="email"
              value={email}
              onChange={(e) => change(e.target.value)}
              autoComplete="email"
              readOnly={code}
              required
            />
          </label>
          {auth && !reset && (
            <label>
              Password
              <input
                name="secret"
                type="password"
                autoComplete={create ? "new-password" : "current-password"}
                minLength={create ? 8 : 1}
                required
              />
            </label>
          )}
          {code && (
            <label>
              Six-digit code
              <input
                name="pin"
                inputMode="numeric"
                pattern="[0-9]{6}"
                autoComplete="one-time-code"
                required
              />
            </label>
          )}
          <output aria-live="polite">{msg}</output>
          <button type="submit" disabled={busy}>
            {busy
              ? "Please wait…"
              : reset
                ? "Send reset link"
                : create
                  ? "Create account"
                  : code
                    ? "Verify code"
                    : auth
                      ? "Sign in"
                      : mode === "smtp"
                        ? "Send email code"
                        : "Get demo code"}
          </button>
        </form>
        {auth ? (
          <>
            {!reset && (
              <button disabled={busy} onClick={() => run("google")}>
                Continue with Google
              </button>
            )}
            <button
              className="link"
              disabled={busy}
              onClick={() => switchTo(step === "login" ? "create" : "login")}
            >
              {step === "login" ? "Create account" : "Back to sign in"}
            </button>
            {step === "login" && (
              <button
                className="link"
                disabled={busy}
                onClick={() => switchTo("reset")}
              >
                Forgot password?
              </button>
            )}
          </>
        ) : (
          code && (
            <>
              <button
                className="link"
                disabled={busy}
                onClick={() => run("resend")}
              >
                Resend after 60 seconds
              </button>
              <button className="link" onClick={() => switchTo("login")}>
                Change email
              </button>
            </>
          )
        )}
        <small>
          Use fictional visit details only.{" "}
          {auth
            ? "Your profile and visits are stored in Firestore."
            : mode === "smtp"
              ? "Only the configured test inbox receives mail."
              : "Simulated sign-in. Anyone can view demo codes."}
        </small>
      </section>
    </article>
  );
}
fetch("/access")
  .then((r) => r.json())
  .then(async (c) => {
    let auth;
    if (c.firebase) {
      auth = getAuth(initializeApp(c.firebase));
      await setPersistence(auth, inMemoryPersistence);
    }
    root.render(<Login auth={auth} mode={c.mode} />);
  })
  .catch(() =>
    root.render("Unable to load sign-in settings. Check the server terminal."),
  );
