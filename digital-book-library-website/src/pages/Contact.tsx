import { useState } from "react";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);

    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.email.trim()) nextErrors.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      nextErrors.email = "Please enter a valid email address.";
    if (!form.message.trim() || form.message.trim().length < 10)
      nextErrors.message = "Please enter a message (at least 10 characters).";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSending(true);
    // Simulate network send
    setTimeout(() => {
      setSending(false);
      setSent(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1100);
  };

  return (
    <div>
      <section className="bg-gradient-to-br from-[#0B1E3F] to-[#1e3a8a] text-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="text-xs uppercase tracking-widest text-[#D4A437] font-semibold mb-3">
            Get in touch
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4 leading-tight">
            We'd love to hear from you.
          </h1>
          <p className="text-slate-300 max-w-2xl text-lg">
            Questions, partnership inquiries, or just a word of encouragement?
            Reach out—we read every message.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 pb-28 grid md:grid-cols-5 gap-8">
        <div className="md:col-span-2 space-y-5">
          <a
            href="mailto:passionflamenetwork@gmail.com"
            className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-100 hover:border-[#0B1E3F]/30 hover:bg-slate-50/50 transition group"
          >
            <div className="text-2xl">✉️</div>
            <div>
              <div className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Email</div>
              <div className="font-medium text-[#0B1E3F] group-hover:text-[#D4A437]">
                passionflamenetwork@gmail.com
              </div>
              <div className="text-xs text-slate-500 mt-0.5">Tap to send an email</div>
            </div>
          </a>
          <a
            href="https://wa.me/2348157869684"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-100 hover:border-green-200 hover:bg-green-50/40 transition group"
          >
            <div className="text-2xl">💬</div>
            <div>
              <div className="text-xs uppercase tracking-wider text-slate-500 font-semibold">WhatsApp</div>
              <div className="font-medium text-[#0B1E3F] group-hover:text-green-600">
                +234 815 786 9684
              </div>
              <div className="text-xs text-green-600 mt-0.5 font-medium">Tap to chat →</div>
            </div>
          </a>
          <Info icon="🌍" title="Based in" value="Port Harcourt, Nigeria" />
          <Info icon="⏰" title="Response time" value="Within 48 hours" />

          <div className="pt-4">
            <h3 className="font-serif font-bold text-[#0B1E3F] mb-3">Follow along</h3>
            <div className="flex gap-3">
              {[
                {
                  name: "Facebook",
                  url: "https://web.facebook.com/oluwatobi.loba.733",
                  path: "M13 22v-8h3l1-4h-4V7.5c0-1 .5-2 2-2h2V2h-3c-3 0-5 1.8-5 5v3H6v4h3v8h4z",
                },
                {
                  name: "Instagram",
                  url: "https://www.instagram.com/tobilobaolagbiyi/",
                  path: "M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2-.1-1.2-.1-1.6-.1-4.8s0-3.6.1-4.8c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4 1.2-.1 1.6-.1 4.8-.1M12 0C8.7 0 8.3 0 7.1.1 5.8.1 5 .3 4.2.6c-.8.3-1.5.7-2.2 1.4C1.3 2.7.9 3.4.6 4.2.3 5 .1 5.8.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.1 1.3.3 2.1.6 2.9.3.8.7 1.5 1.4 2.2.7.7 1.4 1.1 2.2 1.4.8.3 1.6.5 2.9.6 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c1.3-.1 2.1-.3 2.9-.6.8-.3 1.5-.7 2.2-1.4.7-.7 1.1-1.4 1.4-2.2.3-.8.5-1.6.6-2.9.1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.1-1.3-.3-2.1-.6-2.9-.3-.8-.7-1.5-1.4-2.2C21.3 1.3 20.6.9 19.8.6 19 .3 18.2.1 16.9.1 15.7 0 15.3 0 12 0zm0 5.8c-3.4 0-6.2 2.8-6.2 6.2s2.8 6.2 6.2 6.2 6.2-2.8 6.2-6.2S15.4 5.8 12 5.8zm0 10.2c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4zm6.4-11.8c-.8 0-1.4.6-1.4 1.4s.6 1.4 1.4 1.4 1.4-.6 1.4-1.4-.6-1.4-1.4-1.4z",
                },
                {
                  name: "YouTube",
                  url: "https://www.youtube.com/channel/UCPWfZAdiRsTuF0Lx8t477ug",
                  path: "M23 7.2s-.2-1.6-.9-2.3c-.9-.9-1.8-.9-2.3-1C16.5 3.6 12 3.6 12 3.6s-4.5 0-7.8.3c-.5.1-1.4.1-2.3 1C1.2 5.6 1 7.2 1 7.2S.8 9 .8 10.9v1.8C.8 14.6 1 16.4 1 16.4s.2 1.6.9 2.3c.9.9 2.1.9 2.6 1 1.9.2 8.5.3 8.5.3s4.5 0 7.8-.3c.5-.1 1.4-.1 2.3-1 .7-.7.9-2.3.9-2.3s.2-1.8.2-3.7v-1.8C23.2 9 23 7.2 23 7.2zM9.7 14.4V8l6.3 3.2-6.3 3.2z",
                },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${s.name}`}
                  className="w-10 h-10 rounded-full bg-slate-100 hover:bg-[#0B1E3F] hover:text-white text-[#0B1E3F] flex items-center justify-center transition"
                  title={s.name}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-3">
          {sent ? (
            <div className="p-8 rounded-2xl bg-green-50 border border-green-100 text-center">
              <div className="w-16 h-16 rounded-full bg-green-100 mx-auto mb-5 flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3"><path d="M5 13l4 4L19 7"/></svg>
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#0B1E3F] mb-2">Message received!</h3>
              <p className="text-slate-600">Thank you, {form.name.split(" ")[0]}. We'll respond within 48 hours.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-100 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Your name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Jane Doe"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-[#0B1E3F]/20 focus:border-[#0B1E3F] ${
                      touched && errors.name ? "border-red-300 bg-red-50/40" : "border-slate-200"
                    }`}
                  />
                  {touched && errors.name && (
                    <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email *</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="jane@example.com"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-[#0B1E3F]/20 focus:border-[#0B1E3F] ${
                      touched && errors.email ? "border-red-300 bg-red-50/40" : "border-slate-200"
                    }`}
                  />
                  {touched && errors.email && (
                    <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="What is this about?"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B1E3F]/20 focus:border-[#0B1E3F]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Message *</label>
                <textarea
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message here..."
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-[#0B1E3F]/20 focus:border-[#0B1E3F] resize-none ${
                    touched && errors.message ? "border-red-300 bg-red-50/40" : "border-slate-200"
                  }`}
                />
                {touched && errors.message && (
                  <p className="text-xs text-red-600 mt-1">{errors.message}</p>
                )}
              </div>
              <button
                type="submit"
                disabled={sending}
                className="w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-[#0B1E3F] to-[#1e3a8a] hover:shadow-lg hover:shadow-[#0B1E3F]/20 hover:brightness-110 active:scale-[0.98] transition disabled:opacity-70 disabled:cursor-wait flex items-center justify-center gap-2"
              >
                {sending ? (
                  <>
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25" />
                      <path d="M22 12a10 10 0 01-10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                    Sending your message...
                  </>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
                    Send message
                  </>
                )}
              </button>
              {touched && Object.keys(errors).length > 0 && (
                <p className="text-xs text-center text-red-600">
                  Please fix the highlighted fields above.
                </p>
              )}
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

function Info({ icon, title, value }: { icon: string; title: string; value: string }) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-100">
      <div className="text-2xl">{icon}</div>
      <div>
        <div className="text-xs uppercase tracking-wider text-slate-500 font-semibold">{title}</div>
        <div className="font-medium text-[#0B1E3F]">{value}</div>
      </div>
    </div>
  );
}
