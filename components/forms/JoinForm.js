"use client";

import { useEffect, useState } from "react";
import { Field } from "./Field";
import { ChoiceGroup } from "./ChoiceGroup";
import { Button } from "@/components/primitives/Button";
import { TextLink } from "@/components/primitives/TextLink";
import { Divider } from "@/components/layout/Divider";
import { programs } from "@/content/programs";
import { submitJoinForm } from "@/lib/submitJoinForm";

/**
 * JoinForm — the application form behind the site's single global CTA.
 * Spec: COMPONENTS.md §12, DESIGN_SYSTEM.md §14, and the two field groups
 * specified directly for this build: Motivation & Interest, and Skills &
 * Background.
 *
 * This is deliberately a longer form than DESIGN_SYSTEM.md §12's original
 * three-field volunteer form ("every additional field costs sign-ups").
 * That guidance still holds — every optional field here really is optional,
 * and the ones that are required are the minimum needed to route an
 * applicant to the right person. The brief for *this* form explicitly asked
 * for two structured sections beyond contact info, so it is built to that
 * brief rather than the shorter one written before it existed.
 *
 * Contact capture is name + WhatsApp (email optional) rather than name +
 * email — SITEMAP.md's own prior finding, confirmed when this was built:
 * WhatsApp, not email, is the channel this audience actually uses.
 *
 * Submission is real UI, stubbed backend — see lib/submitJoinForm.js for
 * exactly what that means and how to change it. Every state below (idle,
 * submitting, success, error) is fully implemented and reachable; only the
 * destination the data goes to is a placeholder.
 */

const AVAILABILITY_OPTIONS = [
  { value: "weekday-evenings", label: "Weekday evenings" },
  { value: "weekends", label: "Weekends" },
  { value: "flexible", label: "Flexible / varies" },
];

const PROGRAM_OPTIONS = programs.map((program) => ({
  value: program.id,
  label: program.name,
}));

const INITIAL_VALUES = {
  name: "",
  whatsapp: "",
  email: "",
  motivation: "",
  interests: [],
  availability: "",
  skills: "",
  languages: "",
  experience: "",
  consent: false,
};

/**
 * Validates on blur, not on keystroke (COMPONENTS.md §12) — this function is
 * called from a blur handler and from the submit handler, never from
 * onChange, so an error never appears while someone is still mid-word.
 */
function validate(values) {
  const errors = {};

  if (!values.name.trim()) errors.name = "Tell us your name.";

  if (!values.whatsapp.trim()) {
    errors.whatsapp = "A WhatsApp number is how we'll actually reach you.";
  }

  if (values.email.trim() && !/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = "That doesn't look like a complete email address.";
  }

  if (!values.motivation.trim()) {
    errors.motivation = "A line or two is enough — just tell us why.";
  }

  if (values.interests.length === 0) {
    errors.interests = "Pick at least one.";
  }

  if (!values.availability) {
    errors.availability = "Pick the one that's closest.";
  }

  if (!values.consent) {
    errors.consent = "We need this to get in touch with you.";
  }

  return errors;
}

export function JoinForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  // Incremented on every *failed* submit attempt, specifically so the effect
  // below can move focus after each one — not just the first. See the note
  // on that effect for why this exists rather than focusing inline in
  // `handleSubmit`.
  const [failedAttempt, setFailedAttempt] = useState(0);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  const errors = validate(values);
  const isVisible = (field) => touched[field] || submitAttempted;

  const setField = (field, value) => setValues((v) => ({ ...v, [field]: value }));
  const onBlur = (field) => setTouched((t) => ({ ...t, [field]: true }));

  /**
   * FIX, caught only by actually clicking submit and checking
   * `document.activeElement` rather than trusting the code by eye: focusing
   * the error summary from inside `handleSubmit` never worked. React state
   * updates are asynchronous — `setSubmitAttempted(true)` schedules a
   * re-render, but `document.getElementById("join-form-error-summary")`
   * was being called in the same synchronous pass, *before* that re-render
   * had actually added the element to the DOM. The lookup silently
   * returned `null` every time.
   *
   * The fix is to do the focusing in an effect keyed off a value that only
   * changes on a failed attempt, so it runs after React has committed the
   * render that put the summary on the page — effects are guaranteed to run
   * post-commit, which is exactly the timing this needs.
   */
  useEffect(() => {
    if (failedAttempt > 0) {
      document.getElementById("join-form-error-summary")?.focus();
    }
  }, [failedAttempt]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitAttempted(true);

    const currentErrors = validate(values);
    if (Object.keys(currentErrors).length > 0) {
      // Errors summarised at the top, with focus moved there on failed
      // submit (COMPONENTS.md §12) — the actual focus call lives in the
      // effect above.
      setFailedAttempt((n) => n + 1);
      return;
    }

    setStatus("submitting");
    try {
      await submitJoinForm(values);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  // Success replaces the form entirely — it does not sit beneath it
  // (COMPONENTS.md §12) — and says what happens next.
  if (status === "success") {
    return (
      <div role="status" className="max-w-[52ch]">
        <h2 className="font-display text-display-m">Sent.</h2>
        <p className="mt-4 max-w-[46ch] text-lead text-ink/72">
          Someone from DIFFO will reach out on WhatsApp. If a week goes by
          and you haven&rsquo;t heard anything, message us on{" "}
          <TextLink
            href="https://www.instagram.com/differentfocustanzania/"
            external
          >
            Instagram
          </TextLink>{" "}
          instead — it&rsquo;s the fastest way to reach a real person.
        </p>
      </div>
    );
  }

  const errorEntries = Object.entries(errors);
  const showSummary = submitAttempted && errorEntries.length > 0;

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-[640px]">
      {showSummary && (
        <div
          id="join-form-error-summary"
          tabIndex={-1}
          role="alert"
          className="mb-8 rounded-lg border border-alert/32 bg-alert/4 p-5"
        >
          <p className="text-body font-medium text-alert">
            {errorEntries.length === 1
              ? "One thing needs fixing before this can send:"
              : `${errorEntries.length} things need fixing before this can send:`}
          </p>
          <ul className="mt-2 flex flex-col gap-1 text-caption text-alert">
            {errorEntries.map(([field, message]) => (
              <li key={field}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      {status === "error" && (
        <div role="alert" className="mb-8 rounded-lg border border-alert/32 bg-alert/4 p-5">
          <p className="text-body font-medium text-alert">
            That didn&rsquo;t go through.
          </p>
          <p className="mt-2 max-w-[46ch] text-caption text-ink/72">
            Try again, or message us directly on{" "}
            <TextLink
              href="https://www.instagram.com/differentfocustanzania/"
              external
            >
              Instagram
            </TextLink>
            .
          </p>
        </div>
      )}

      {/* --- About you ------------------------------------------------- */}
      <h2 className="font-sans text-heading font-semibold text-ink">About you</h2>
      <div className="mt-6 flex flex-col gap-6">
        <Field
          id="name"
          label="Name"
          required
          value={values.name}
          onChange={(e) => setField("name", e.target.value)}
          onBlur={() => onBlur("name")}
          error={isVisible("name") ? errors.name : undefined}
          autoComplete="name"
        />
        <div className="grid gap-6 sm:grid-cols-2">
          <Field
            id="whatsapp"
            label="WhatsApp number"
            type="tel"
            required
            value={values.whatsapp}
            onChange={(e) => setField("whatsapp", e.target.value)}
            onBlur={() => onBlur("whatsapp")}
            error={isVisible("whatsapp") ? errors.whatsapp : undefined}
            autoComplete="tel"
            placeholder="+255 7XX XXX XXX"
          />
          <Field
            id="email"
            label="Email"
            type="email"
            value={values.email}
            onChange={(e) => setField("email", e.target.value)}
            onBlur={() => onBlur("email")}
            error={isVisible("email") ? errors.email : undefined}
            autoComplete="email"
          />
        </div>
      </div>

      <Divider className="my-10" />

      {/* --- Motivation & Interest --------------------------------------
          The two field groups specified for this form. */}
      <h2 className="font-sans text-heading font-semibold text-ink">
        Motivation &amp; interest
      </h2>
      <div className="mt-6 flex flex-col gap-6">
        <Field
          as="textarea"
          id="motivation"
          label="Why do you want to join?"
          required
          value={values.motivation}
          onChange={(e) => setField("motivation", e.target.value)}
          onBlur={() => onBlur("motivation")}
          error={isVisible("motivation") ? errors.motivation : undefined}
        />
        <ChoiceGroup
          legend="Which of our programs interest you most?"
          name="interests"
          multiple
          required
          options={PROGRAM_OPTIONS}
          value={values.interests}
          onChange={(v) => setField("interests", v)}
          error={isVisible("interests") ? errors.interests : undefined}
        />
        <ChoiceGroup
          legend="What's your availability?"
          name="availability"
          required
          options={AVAILABILITY_OPTIONS}
          value={values.availability}
          onChange={(v) => setField("availability", v)}
          error={isVisible("availability") ? errors.availability : undefined}
        />
      </div>

      <Divider className="my-10" />

      {/* --- Skills & Background ----------------------------------------
          The second field group specified for this form. Everything here
          is optional — matching people to the right department is the
          goal, not gatekeeping people who don't have a professional skill
          to list yet. */}
      <h2 className="font-sans text-heading font-semibold text-ink">
        Skills &amp; background
      </h2>
      <div className="mt-6 flex flex-col gap-6">
        <Field
          id="skills"
          label="Any skills you'd bring?"
          hint="Marketing, design, logistics, legal, photography — whatever it is."
          value={values.skills}
          onChange={(e) => setField("skills", e.target.value)}
        />
        <Field
          id="languages"
          label="Languages you speak"
          value={values.languages}
          onChange={(e) => setField("languages", e.target.value)}
        />
        <Field
          as="textarea"
          id="experience"
          label="Past volunteer experience"
          value={values.experience}
          onChange={(e) => setField("experience", e.target.value)}
        />
      </div>

      <Divider className="my-10" />

      <label className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={values.consent}
          onChange={(e) => setField("consent", e.target.checked)}
          onBlur={() => onBlur("consent")}
          className="mt-1 h-5 w-5 shrink-0 rounded-sm border border-ink/48 accent-iris"
        />
        <span className="text-body text-ink/72">
          I agree to be contacted about volunteering with {"DIFFO"}. See our{" "}
          <TextLink href="/privacy">Privacy Policy</TextLink>.
        </span>
      </label>
      {isVisible("consent") && errors.consent && (
        <p className="mt-2 text-caption text-alert">{errors.consent}</p>
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={status === "submitting"}
        className="mt-10 w-full sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Send application"}
      </Button>
    </form>
  );
}
