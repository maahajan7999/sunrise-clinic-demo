import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, Loader2 } from "lucide-react";
import { CLINIC_CONFIG } from "../config";
import { ActionButton } from "./Button";

interface FormErrors {
  name?: string;
  phone?: string;
  preferredDate?: string;
  preferredSession?: string;
  concern?: string;
}

export function BookingForm() {
  const navigate = useNavigate();
  const todayIso = new Date().toISOString().split("T")[0];

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState(todayIso);
  const [preferredSession, setPreferredSession] = useState<
    "morning" | "evening"
  >("morning");
  const [concern, setConcern] = useState("");
  // Hidden honeypot field to catch automated spam bots
  const [honeypot, setHoneypot] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, "");
    const trimmedConcern = concern.trim();

    if (trimmedName.length < 2) {
      nextErrors.name =
        "Please enter the patient's full name (at least 2 characters).";
    }

    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone =
        "Please enter a valid 10-digit mobile or phone number.";
    }

    if (!preferredDate) {
      nextErrors.preferredDate = "Please select a preferred consultation date.";
    } else if (preferredDate < todayIso) {
      nextErrors.preferredDate = "Please choose today or an upcoming date.";
    }

    if (!preferredSession) {
      nextErrors.preferredSession =
        "Please choose morning or evening session.";
    }

    if (trimmedConcern.length < 3) {
      nextErrors.concern =
        "Please share a brief note about your health concern.";
    }

    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    // Silent bot trap if honeypot is populated
    if (honeypot.trim().length > 0) {
      setSubmittedSuccess(true);
      navigate("/thank-you", {
        state: {
          booking: {
            name: name.trim(),
            preferredDate,
            preferredSession,
          },
        },
      });
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const payload = {
      name: name.trim(),
      phone: phone.trim(),
      preferredDate,
      preferredSession,
      concern: concern.trim(),
      submittedAt: new Date().toISOString(),
    };

    setSubmitting(true);

    try {
      if (CLINIC_CONFIG.FORM_ENDPOINT.trim() !== "") {
        const response = await fetch(CLINIC_CONFIG.FORM_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain;charset=utf-8",
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
      }

      setSubmittedSuccess(true);
      setTimeout(() => {
        navigate("/thank-you", {
          state: { booking: payload },
        });
      }, 350);
    } catch {
      setSubmitError(
        `We could not send your request right now. Please book via WhatsApp or call ${CLINIC_CONFIG.phoneDisplay}.`
      );
      setSubmitting(false);
    }
  };

  if (submittedSuccess) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl bg-[#F8F5EF] border border-[#8A9A82]/35 p-6 text-[#2B2F2A]"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="w-6 h-6 text-[#5B6B54] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <h3 className="font-heading text-lg font-semibold">
              Appointment request received
            </h3>
            <p className="mt-1 text-sm text-[#2B2F2A]/80">
              Taking you to the confirmation page...
            </p>
          </div>
        </div>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;

  const inputClass =
    "w-full min-h-[44px] rounded-2xl border border-[#2B2F2A]/20 bg-[#F8F5EF]/50 px-4 py-2.5 text-sm text-[#2B2F2A] placeholder:text-[#2B2F2A]/70 focus:bg-white focus:border-[#5B6B54] focus:outline-2 focus:outline-offset-0 focus:outline-[#5B6B54] focus:ring-2 focus:ring-[#5B6B54]/25";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {errorCount > 0
          ? `Please fix ${errorCount} form ${
              errorCount === 1 ? "error" : "errors"
            } below.`
          : ""}
      </div>

      {/* Hidden honeypot field for spam protection */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="clinic-website-field">Leave this field empty</label>
        <input
          id="clinic-website-field"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div>
        <label
          htmlFor="booking-name"
          className="block text-xs font-semibold text-[#2B2F2A] mb-1.5"
        >
          Name <span className="text-[#5B6B54]">*</span>
        </label>
        <input
          id="booking-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Patient full name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "booking-name-error" : undefined}
          className={inputClass}
        />
        {errors.name && (
          <p
            id="booking-name-error"
            role="alert"
            aria-live="polite"
            className="mt-1 text-xs font-semibold text-red-700"
          >
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="booking-phone"
          className="block text-xs font-semibold text-[#2B2F2A] mb-1.5"
        >
          Phone <span className="text-[#5B6B54]">*</span>
        </label>
        <input
          id="booking-phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          placeholder="10-digit phone number"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            if (errors.phone)
              setErrors((prev) => ({ ...prev, phone: undefined }));
          }}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "booking-phone-error" : undefined}
          className={`${inputClass} tabular-nums`}
        />
        {errors.phone && (
          <p
            id="booking-phone-error"
            role="alert"
            aria-live="polite"
            className="mt-1 text-xs font-semibold text-red-700"
          >
            {errors.phone}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label
            htmlFor="booking-date"
            className="block text-xs font-semibold text-[#2B2F2A] mb-1.5"
          >
            Date <span className="text-[#5B6B54]">*</span>
          </label>
          <input
            id="booking-date"
            name="preferredDate"
            type="date"
            required
            min={todayIso}
            value={preferredDate}
            onChange={(e) => {
              setPreferredDate(e.target.value);
              if (errors.preferredDate)
                setErrors((prev) => ({ ...prev, preferredDate: undefined }));
            }}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={
              errors.preferredDate ? "booking-date-error" : undefined
            }
            className={`${inputClass} tabular-nums`}
          />
          {errors.preferredDate && (
            <p
              id="booking-date-error"
              role="alert"
              aria-live="polite"
              className="mt-1 text-xs font-semibold text-red-700"
            >
              {errors.preferredDate}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="booking-session"
            className="block text-xs font-semibold text-[#2B2F2A] mb-1.5"
          >
            Session <span className="text-[#5B6B54]">*</span>
          </label>
          <select
            id="booking-session"
            name="preferredSession"
            value={preferredSession}
            onChange={(e) =>
              setPreferredSession(e.target.value as "morning" | "evening")
            }
            className={inputClass}
          >
            <option value="morning">Morning (till 2:00 PM)</option>
            <option value="evening">Evening (from 6:00 PM)</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="booking-concern"
          className="block text-xs font-semibold text-[#2B2F2A] mb-1.5"
        >
          Message <span className="text-[#5B6B54]">*</span>
        </label>
        <textarea
          id="booking-concern"
          name="concern"
          rows={3}
          required
          placeholder="Briefly share your symptoms or reason for visit"
          value={concern}
          onChange={(e) => {
            setConcern(e.target.value);
            if (errors.concern)
              setErrors((prev) => ({ ...prev, concern: undefined }));
          }}
          aria-invalid={Boolean(errors.concern)}
          aria-describedby={
            errors.concern ? "booking-concern-error" : undefined
          }
          className={inputClass}
        />
        {errors.concern && (
          <p
            id="booking-concern-error"
            role="alert"
            aria-live="polite"
            className="mt-1 text-xs font-semibold text-red-700"
          >
            {errors.concern}
          </p>
        )}
      </div>

      {submitError && (
        <div
          role="alert"
          aria-live="assertive"
          className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 tabular-nums"
        >
          {submitError}
        </div>
      )}

      <ActionButton
        type="submit"
        variant="primary"
        disabled={submitting}
        className="w-full py-3"
      >
        {submitting && (
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
        )}
        <span>{submitting ? "Submitting request..." : "Book Appointment"}</span>
      </ActionButton>
    </form>
  );
}
