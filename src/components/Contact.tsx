import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // Honeypot field
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface SubmissionSuccess {
  referenceId: string;
  message: string;
  storage: string;
}

const INITIAL_FORM: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validateClient = (form: FormValues): FieldErrors => {
    const errors: FieldErrors = {};
    if (form.name.trim().length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      errors.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (form.message.trim().length < 10) {
      errors.message = 'Please write at least 10 characters about your project or idea.';
    }
    return errors;
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in fieldErrors) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    setSuccess(null);

    const errors = validateClient(values);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: FieldErrors;
        referenceId?: string;
        message?: string;
        storage?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setServerError(
          data?.error ||
            'Could not send your message through the server. Please email navinzoro3108@gmail.com directly.'
        );
        return;
      }

      setSuccess({
        referenceId: data.referenceId || 'NK-CONFIRMED',
        message: data.message || 'Your message has been saved by the server.',
        storage: data.storage || 'local',
      });
      setValues(INITIAL_FORM);
      setFieldErrors({});
    } catch {
      setServerError(
        'The contact backend is unreachable right now. Please email navinzoro3108@gmail.com directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="py-5 sm:py-7 px-4 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1320px] mx-auto rounded-2xl bg-crimson-textured text-[#FAF6F0] shadow-2xl overflow-hidden border border-[#FAF6F0]/10"
      >
        <div className="px-6 sm:px-12 lg:px-16 py-10 sm:py-14">
          {/* Top Slide 10 Index */}
          <div className="flex items-center justify-between text-xs font-mono text-[#FAF6F0]/75 mb-6">
            <span>CONTACT · {PERSONAL_INFO.name.toUpperCase()}</span>
            <span>10</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Side: Monumental "Let's Connect / THANK YOU" + Outlined Contact Rows */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="font-script text-3xl sm:text-4xl text-[#FAF6F0] leading-none">
                  Let&apos;s Connect
                </p>
                <h2 className="font-condensed uppercase text-[clamp(3.2rem,7vw,5.75rem)] leading-[0.88] text-[#FAF6F0] mt-1">
                  Thank You
                </h2>
                <p className="mt-4 text-base sm:text-lg font-semibold text-[#FAF6F0]">
                  Let&apos;s Build Something Great.
                </p>
                <p className="mt-2 text-sm text-[#FAF6F0]/85 leading-relaxed">
                  Open to full-stack development internships, collaborative web applications, and
                  creative editing projects.
                </p>
              </div>

              {/* Outlined Cream Pill Contact Channels (Slide 10 signature motif) */}
              <div className="mt-8 space-y-2.5">
                <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-full border border-[#FAF6F0]/70 bg-[#8F1515]/30">
                  <span className="inline-flex items-center gap-2.5 text-sm font-medium text-[#FAF6F0] truncate">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span className="truncate">{PERSONAL_INFO.location}</span>
                  </span>
                  <a
                    href={`tel:${PERSONAL_INFO.phone}`}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[#FAF6F0] hover:underline shrink-0 tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    {PERSONAL_INFO.phone}
                  </a>
                </div>

                <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-full border border-[#FAF6F0]/70 bg-[#8F1515]/30">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="inline-flex items-center gap-2.5 text-sm font-medium text-[#FAF6F0] hover:underline truncate"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span className="truncate">{PERSONAL_INFO.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded-full bg-[#FAF6F0]/15 hover:bg-[#FAF6F0] hover:text-[#B31E1D] text-[#FAF6F0] transition-colors cursor-pointer shrink-0"
                    aria-label="Copy email address"
                    title="Copy email address"
                  >
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-full border border-[#FAF6F0]/70 bg-[#8F1515]/30 hover:bg-[#FAF6F0] hover:text-[#B31E1D] text-sm font-medium text-[#FAF6F0] transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5 truncate">
                    <Linkedin className="w-4 h-4 shrink-0" />
                    <span className="truncate">{PERSONAL_INFO.linkedinLabel}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>

                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-full border border-[#FAF6F0]/70 bg-[#8F1515]/30 hover:bg-[#FAF6F0] hover:text-[#B31E1D] text-sm font-medium text-[#FAF6F0] transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5 truncate">
                    <Github className="w-4 h-4 shrink-0" />
                    <span className="truncate">github.com/navinzoro3108-code</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>

                <a
                  href={PERSONAL_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-full border border-[#FAF6F0]/70 bg-[#8F1515]/30 hover:bg-[#FAF6F0] hover:text-[#B31E1D] text-sm font-medium text-[#FAF6F0] transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Youtube className="w-4 h-4 shrink-0" />
                    <span>YouTube · {PERSONAL_INFO.creatorIdentity}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>

            {/* Right Side: Cream Paper Contact Form Card */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl bg-[#FAF6F0] text-[#241212] p-6 sm:p-8 shadow-xl space-y-4"
              >
                {/* Hidden honeypot input */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={(e) => handleFieldChange('website', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono font-medium text-[#B31E1D] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Alex Morgan"
                      value={values.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md bg-white border text-[#241212] placeholder:text-[#9C8282] focus:outline-none transition-colors ${
                        fieldErrors.name
                          ? 'border-[#B31E1D]'
                          : 'border-[#B31E1D]/25 focus:border-[#B31E1D]'
                      }`}
                    />
                    {fieldErrors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1 text-xs text-[#B31E1D] font-medium"
                      >
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono font-medium text-[#B31E1D] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md bg-white border text-[#241212] placeholder:text-[#9C8282] focus:outline-none transition-colors ${
                        fieldErrors.email
                          ? 'border-[#B31E1D]'
                          : 'border-[#B31E1D]/25 focus:border-[#B31E1D]'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1 text-xs text-[#B31E1D] font-medium"
                      >
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono font-medium text-[#B31E1D] mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="Web project collaboration, internship, or edit inquiry"
                    value={values.subject}
                    onChange={(e) => handleFieldChange('subject', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    aria-describedby={fieldErrors.subject ? 'contact-subject-error' : undefined}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md bg-white border text-[#241212] placeholder:text-[#9C8282] focus:outline-none transition-colors ${
                      fieldErrors.subject
                        ? 'border-[#B31E1D]'
                        : 'border-[#B31E1D]/25 focus:border-[#B31E1D]'
                    }`}
                  />
                  {fieldErrors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1 text-xs text-[#B31E1D] font-medium"
                    >
                      {fieldErrors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono font-medium text-[#B31E1D] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell me about what you are building or how we can work together..."
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md bg-white border text-[#241212] placeholder:text-[#9C8282] focus:outline-none transition-colors resize-y ${
                      fieldErrors.message
                        ? 'border-[#B31E1D]'
                        : 'border-[#B31E1D]/25 focus:border-[#B31E1D]'
                    }`}
                  />
                  {fieldErrors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1 text-xs text-[#B31E1D] font-medium"
                    >
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {serverError && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-[#FCE8E8] border border-[#B31E1D]/40 text-xs sm:text-sm text-[#7A1111] flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 text-[#B31E1D] shrink-0 mt-0.5" />
                    <div className="space-y-2">
                      <div>
                        <p className="font-semibold">Unable to Send Automatically</p>
                        <p>{serverError}</p>
                      </div>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                          values.subject || 'Portfolio Inquiry'
                        )}&body=${encodeURIComponent(
                          `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`
                        )}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-[#B31E1D] text-[#FAF6F0] hover:bg-[#8F1515] transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Send via Email App
                      </a>
                    </div>
                  </div>
                )}

                {success && (
                  <div
                    role="status"
                    className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-600/35 text-xs sm:text-sm text-emerald-950 flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">
                        Message Sent · Reference {success.referenceId}
                      </p>
                      <p>{success.message}</p>
                    </div>
                  </div>
                )}

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#FAF6F0] bg-[#B31E1D] hover:bg-[#8F1515] disabled:opacity-60 disabled:cursor-not-allowed rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                  <span className="text-xs text-[#5C4444]">
                    Validated server-side via /api/contact.
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
