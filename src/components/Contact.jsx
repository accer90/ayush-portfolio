import { useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { MagneticButton, Reveal, SectionHeader } from './MotionPrimitives';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedPayload, setSubmittedPayload] = useState(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a brief subject (at least 3 characters).';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedPayload(null);
      return;
    }

    setErrors({});
    setSubmittedPayload({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    });
  };

  const buildMailtoHref = () => {
    if (!submittedPayload) return personalInfo.emailHref;
    const bodyText = `Name: ${submittedPayload.name}\nEmail: ${submittedPayload.email}\n\n${submittedPayload.message}`;
    return `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      submittedPayload.subject
    )}&body=${encodeURIComponent(bodyText)}`;
  };

  const handleCopyMessage = async () => {
    if (!submittedPayload) return;
    const text = `To: ${personalInfo.email}\nSubject: ${submittedPayload.subject}\nFrom: ${submittedPayload.name} (${submittedPayload.email})\n\n${submittedPayload.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28 lg:py-32">
      <div
        className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[#648CFF]/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow="Get in Touch"
          title="Let's Connect"
          subtitle="I'm open to new opportunities, collaborations, and professional conversations. Feel free to reach out."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Direct Channels */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="glass-panel rounded-3xl p-7 sm:p-8 space-y-6">
              <div>
                <p className="font-[family-name:var(--font-accent)] text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A878]">
                  Direct Contact Details
                </p>
                <p className="mt-2 text-sm text-[#A5A7AE]">
                  {personalInfo.relocationNote}. Available for interviews in person, by phone, or online.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 rounded-2xl border border-white/[0.07] bg-[#101114]/70 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#648CFF]/15 text-[#648CFF]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#A5A7AE]">Phone</p>
                    <a
                      href={personalInfo.phoneHref}
                      className="mt-0.5 block font-medium text-[#F5F3EF] transition-colors hover:text-[#648CFF]"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-white/[0.07] bg-[#101114]/70 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C6A878]/15 text-[#C6A878]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-[#A5A7AE]">Email</p>
                    <a
                      href={personalInfo.emailHref}
                      className="mt-0.5 block truncate font-medium text-[#F5F3EF] transition-colors hover:text-[#648CFF]"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-white/[0.07] bg-[#101114]/70 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#A5A7AE]">Location</p>
                    <p className="mt-0.5 font-medium text-[#F5F3EF]">{personalInfo.location}</p>
                  </div>
                </div>
              </div>

              {/* Direct Action Buttons */}
              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                <MagneticButton
                  as="a"
                  href={personalInfo.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#648CFF] px-4 py-3 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#527BFF]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </MagneticButton>

                <MagneticButton
                  as="a"
                  href={personalInfo.emailHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#101114]/80 px-4 py-3 text-xs sm:text-sm font-medium text-[#F5F3EF] transition-colors hover:border-[#C6A878]/60"
                >
                  <Mail className="h-4 w-4 text-[#C6A878]" />
                  <span>Email Me</span>
                </MagneticButton>

                <MagneticButton
                  as="a"
                  href={personalInfo.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs sm:text-sm font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </MagneticButton>
              </div>
            </div>
          </Reveal>

          {/* Right Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-7 sm:p-9 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-4">
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#F5F3EF]">
                  Draft a Message
                </h3>
                <span className="text-xs text-[#A5A7AE]">
                  All fields required
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#A5A7AE]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Rohan Sharma"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full rounded-xl border bg-[#101114]/85 px-4 py-3 text-sm text-[#F5F3EF] placeholder:text-[#6B6E78] focus:outline-none focus:ring-2 ${
                      errors.name
                        ? 'border-rose-400/70 focus:ring-rose-400/40'
                        : 'border-white/12 focus:border-[#648CFF] focus:ring-[#648CFF]/30'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#A5A7AE]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-xl border bg-[#101114]/85 px-4 py-3 text-sm text-[#F5F3EF] placeholder:text-[#6B6E78] focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'border-rose-400/70 focus:ring-rose-400/40'
                        : 'border-white/12 focus:border-[#648CFF] focus:ring-[#648CFF]/30'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#A5A7AE]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Entry-level opportunity / Interview inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className={`w-full rounded-xl border bg-[#101114]/85 px-4 py-3 text-sm text-[#F5F3EF] placeholder:text-[#6B6E78] focus:outline-none focus:ring-2 ${
                    errors.subject
                      ? 'border-rose-400/70 focus:ring-rose-400/40'
                      : 'border-white/12 focus:border-[#648CFF] focus:ring-[#648CFF]/30'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#A5A7AE]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share role details, location, or how we can connect..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full resize-y rounded-xl border bg-[#101114]/85 px-4 py-3 text-sm text-[#F5F3EF] placeholder:text-[#6B6E78] focus:outline-none focus:ring-2 ${
                    errors.message
                      ? 'border-rose-400/70 focus:ring-rose-400/40'
                      : 'border-white/12 focus:border-[#648CFF] focus:ring-[#648CFF]/30'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Honest No-Backend Notice after Validation */}
              {submittedPayload && (
                <div
                  role="status"
                  className="rounded-2xl border border-[#648CFF]/40 bg-[#648CFF]/10 p-4 text-sm text-[#E5ECFF]"
                >
                  <div className="flex items-start gap-3">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#648CFF]" />
                    <div className="space-y-3">
                      <p className="leading-relaxed">
                        <strong>Your message is validated and ready.</strong> This static portfolio does not run a backend mail server, so nothing was transmitted automatically. Choose an option below to send it directly:
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#648CFF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#527BFF]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Open in Email App</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyMessage}
                          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#101114]/80 px-4 py-2 text-xs font-medium text-[#F5F3EF] transition-colors hover:border-white/30"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                              <span>Copied to Clipboard</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Message</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[#A5A7AE]">
                  Prefer instant messaging? Use the Call, Email, or WhatsApp buttons.
                </p>
                <MagneticButton
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F5F3EF] px-6 py-3 text-sm font-semibold text-[#101114] transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#648CFF]"
                >
                  <Send className="h-4 w-4" />
                  <span>Prepare Message</span>
                </MagneticButton>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
