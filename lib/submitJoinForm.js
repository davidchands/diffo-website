/**
 * submitJoinForm — the one function to replace once DIFFO has decided where
 * applications should actually go.
 *
 * STATUS: STUBBED. Nothing sent by this form currently reaches anyone. This
 * was a deliberate, explicit decision — the alternative backends (a
 * third-party relay like Formspree, a Next.js Route Handler emailing
 * through a service like Resend) each need an account, an API key, or a
 * verified sending domain that didn't exist at the time this was built, and
 * shipping the wrong one silently would be worse than shipping none and
 * saying so plainly, here and in the form's own submit handler.
 *
 * The whole rest of the form — every field, its validation, the loading/
 * success/error states in components/forms/JoinForm.js — is real and
 * finished. Wiring a real backend later is a change to this one function,
 * not a rebuild of the form.
 *
 * TO WIRE A REAL BACKEND:
 *
 *   Formspree (fastest — no custom backend code):
 *     const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
 *       method: "POST",
 *       headers: { "Content-Type": "application/json", Accept: "application/json" },
 *       body: JSON.stringify(data),
 *     });
 *     if (!res.ok) throw new Error("submission failed");
 *
 *   A Next.js Route Handler + Resend (keeps it in this codebase):
 *     Add app/api/join/route.js that reads the request body and calls
 *     Resend's API with an API key from an environment variable, then:
 *     const res = await fetch("/api/join", {
 *       method: "POST",
 *       headers: { "Content-Type": "application/json" },
 *       body: JSON.stringify(data),
 *     });
 *     if (!res.ok) throw new Error("submission failed");
 *
 * Either way, throwing on failure is what the form expects — JoinForm
 * catches it and shows its designed error state.
 *
 * @param {object} data - The validated form values.
 * @returns {Promise<void>} Resolves on success, throws on failure.
 */
export async function submitJoinForm(data) {
  // Simulated network latency, so the submitting/success states in
  // JoinForm.js are genuinely exercisable rather than resolving instantly —
  // remove this once a real request replaces it below.
  await new Promise((resolve) => setTimeout(resolve, 900));

  if (process.env.NODE_ENV !== "production") {
    console.info(
      "[submitJoinForm] STUBBED — no backend wired yet. Would have sent:",
      data,
    );
  }

  // Always "succeeds" for now. A real implementation throws on a failed
  // request so the form's error state (components/forms/JoinForm.js) has
  // something real to catch.
}
