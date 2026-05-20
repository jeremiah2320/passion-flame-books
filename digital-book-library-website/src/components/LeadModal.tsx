import { useEffect, useState } from "react";
import type { Book } from "../data/books";
import { downloadBookPdf } from "../lib/pdf";
import { markUnlocked, newId, saveLead } from "../lib/storage";

interface Props {
  book: Book | null;
  onClose: () => void;
}

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  state: string;
  country: string;
  occupation: string;
  gender: string;
  organization: string;
  referral: string;
  consent: boolean;
}

const INITIAL: FormData = {
  fullName: "",
  email: "",
  phone: "",
  state: "",
  country: "",
  occupation: "",
  gender: "",
  organization: "",
  referral: "",
  consent: false,
};

const COUNTRIES = [
  "Nigeria", "United States", "United Kingdom", "Canada", "Ghana",
  "South Africa", "Kenya", "India", "Australia", "Other",
];

export function LeadModal({ book, onClose }: Props) {
  const [form, setForm] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [step, setStep] = useState<"form" | "success">("form");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (book) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [book]);

  if (!book) return null;

  const update = (k: keyof FormData, v: string | boolean) =>
    setForm((f) => ({ ...f, [k]: v }));

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2)
      e.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Please enter a valid email address.";
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 7)
      e.phone = "Please enter a valid phone number.";
    if (!form.state.trim()) e.state = "State is required.";
    if (!form.country.trim()) e.country = "Country is required.";
    if (!form.consent) e.consent = "Please agree to the privacy terms.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    // simulate network delay
    setTimeout(() => {
      saveLead({
        id: newId(),
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        state: form.state.trim(),
        country: form.country.trim(),
        occupation: form.occupation.trim() || undefined,
        gender: form.gender || undefined,
        organization: form.organization.trim() || undefined,
        referral: form.referral || undefined,
        downloadedBookTitle: book.title,
        downloadedBookId: book.id,
        downloadedAt: new Date().toISOString(),
      });
      markUnlocked(book.id);
      setSubmitting(false);
      setStep("success");
      // Auto-trigger download
      setTimeout(() => {
        downloadBookPdf(book, form.fullName.trim());
      }, 600);
    }, 500);
  };

  const close = () => {
    setStep("form");
    setForm(INITIAL);
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1E3F]/70 backdrop-blur-sm animate-fadeIn"
      onClick={close}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {step === "form" ? (
          <>
            <div className={`relative p-6 sm:p-8 bg-gradient-to-br ${book.cover.bg} text-white rounded-t-2xl`}>
              <button
                onClick={close}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
                aria-label="Close"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
              <div className="text-xs tracking-widest uppercase text-white/70 mb-2">
                Downloading
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-1">
                {book.title}
              </h3>
              <p className="text-sm text-white/80">by {book.author}</p>
              <p className="text-sm text-white/90 mt-3 max-w-md">
                Enter your details below to unlock your free PDF copy. We'll also
                send you new releases and resources from the author.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Full Name *" error={errors.fullName}>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => update("fullName", e.target.value)}
                    placeholder="Jane Doe"
                    className={inputCls(errors.fullName)}
                  />
                </Field>
                <Field label="Email Address *" error={errors.email}>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="jane@example.com"
                    className={inputCls(errors.email)}
                  />
                </Field>
                <Field label="Phone Number *" error={errors.phone}>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="+1 555 123 4567"
                    className={inputCls(errors.phone)}
                  />
                </Field>
                <Field label="Gender">
                  <select
                    value={form.gender}
                    onChange={(e) => update("gender", e.target.value)}
                    className={inputCls()}
                  >
                    <option value="">Select (optional)</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Prefer not to say</option>
                  </select>
                </Field>
                <Field label="State / Province *" error={errors.state}>
                  <input
                    type="text"
                    value={form.state}
                    onChange={(e) => update("state", e.target.value)}
                    placeholder="Lagos, California..."
                    className={inputCls(errors.state)}
                  />
                </Field>
                <Field label="Country *" error={errors.country}>
                  <select
                    value={form.country}
                    onChange={(e) => update("country", e.target.value)}
                    className={inputCls(errors.country)}
                  >
                    <option value="">Select country</option>
                    {COUNTRIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Occupation">
                  <input
                    type="text"
                    value={form.occupation}
                    onChange={(e) => update("occupation", e.target.value)}
                    placeholder="Student, Pastor, Engineer..."
                    className={inputCls()}
                  />
                </Field>
                <Field label="Ministry / Organization">
                  <input
                    type="text"
                    value={form.organization}
                    onChange={(e) => update("organization", e.target.value)}
                    placeholder="Optional"
                    className={inputCls()}
                  />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="How did you hear about us?">
                    <select
                      value={form.referral}
                      onChange={(e) => update("referral", e.target.value)}
                      className={inputCls()}
                    >
                      <option value="">Select (optional)</option>
                      <option>Social Media</option>
                      <option>Friend / Family</option>
                      <option>Church / Ministry</option>
                      <option>Google Search</option>
                      <option>Email Newsletter</option>
                      <option>Other</option>
                    </select>
                  </Field>
                </div>
              </div>

              <label className="flex items-start gap-3 text-sm text-slate-600 cursor-pointer pt-2">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => update("consent", e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#0B1E3F]"
                />
                <span>
                  I agree to the{" "}
                  <span className="text-[#0B1E3F] font-medium">Privacy Policy</span>{" "}
                  and consent to receiving occasional emails about new releases and
                  resources.
                </span>
              </label>
              {errors.consent && (
                <p className="text-xs text-red-600">{errors.consent}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl text-white font-semibold bg-gradient-to-r from-[#0B1E3F] to-[#1e3a8a] hover:shadow-lg hover:shadow-[#0B1E3F]/20 transition disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Spinner /> Preparing your download...
                  </>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
                    Get My Free Copy
                  </>
                )}
              </button>

              <p className="text-xs text-slate-500 text-center pt-1">
                🔒 Your information is secure and will never be shared.
              </p>
            </form>
          </>
        ) : (
          <div className="p-8 sm:p-12 text-center">
            <div className="w-20 h-20 rounded-full bg-green-100 mx-auto mb-6 flex items-center justify-center">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3"><path d="M5 13l4 4L19 7"/></svg>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1E3F] mb-3">
              Thank you, {form.fullName.split(" ")[0]}!
            </h3>
            <p className="text-slate-600 max-w-md mx-auto mb-6">
              Your download of <span className="font-semibold text-[#0B1E3F]">{book.title}</span> should begin automatically.
              We've also sent a welcome email with more resources.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => downloadBookPdf(book, form.fullName.trim())}
                className="px-6 py-3 rounded-xl font-semibold text-white bg-[#0B1E3F] hover:bg-[#0f2a5c] transition"
              >
                Download again
              </button>
              <button
                onClick={close}
                className="px-6 py-3 rounded-xl font-semibold text-[#0B1E3F] border border-slate-200 hover:bg-slate-50 transition"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}

function inputCls(error?: string) {
  return `w-full px-3.5 py-2.5 rounded-lg border text-sm transition focus:outline-none focus:ring-2 focus:ring-[#0B1E3F]/20 ${
    error
      ? "border-red-300 bg-red-50/40"
      : "border-slate-200 bg-white hover:border-slate-300 focus:border-[#0B1E3F]"
  }`;
}

function Spinner() {
  return (
    <svg
      className="animate-spin w-5 h-5"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <path d="M22 12a10 10 0 01-10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
