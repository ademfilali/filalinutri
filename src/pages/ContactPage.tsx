import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MessageSquare } from 'lucide-react';
import { PageHeroBackdrop } from '../components/PageHeroBackdrop';
import { FIELD_PHOTOS, VERIFIED_CONTACT } from '../data/assets';
import { TranslationBundle } from '../i18n';

interface ContactPageProps {
  t: TranslationBundle;
}

export const ContactPage: React.FC<ContactPageProps> = ({ t }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    organization: '',
    email: '',
    country: '',
    subject: '',
    message: '',
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (
      !formData.fullName.trim() ||
      !emailRegex.test(formData.email.trim()) ||
      !formData.message.trim()
    ) {
      setErrorMsg(t.contactPage.validationError);
      setStatusMsg(null);
      return false;
    }
    setErrorMsg(null);
    return true;
  };

  const buildStructuredBody = (): string => {
    return [
      `Name: ${formData.fullName.trim()}`,
      `Organization: ${formData.organization.trim() || '—'}`,
      `Email: ${formData.email.trim()}`,
      `Country / Region: ${formData.country.trim() || '—'}`,
      `Subject: ${formData.subject.trim() || 'FILALINUTRI Inquiry'}`,
      '',
      formData.message.trim(),
    ].join('\n');
  };

  const handleMailto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(
      formData.subject.trim() || `FILALINUTRI Inquiry — ${formData.fullName.trim()}`
    );
    const body = encodeURIComponent(buildStructuredBody());
    window.location.href = `mailto:${VERIFIED_CONTACT.email}?subject=${subject}&body=${body}`;
    setStatusMsg(t.contactPage.dispatchedMessage);
  };

  const handleWhatsApp = () => {
    if (!validate()) return;
    const text = encodeURIComponent(buildStructuredBody());
    window.location.href = `${VERIFIED_CONTACT.whatsappUrl}?text=${text}`;
    setStatusMsg(t.contactPage.dispatchedMessage);
  };

  const handleCopy = async () => {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(buildStructuredBody());
      setCopied(true);
      setStatusMsg(t.contactPage.copiedConfirm);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatusMsg(t.contactPage.dispatchedMessage);
    }
  };

  return (
    <div>
      {/* Dark Institutional Header */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#061430] py-16 text-white sm:py-24">
        <PageHeroBackdrop src={FIELD_PHOTOS.calfHousingFacility} positionClass="object-center" intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono-data text-xs tracking-[0.14em] text-[#D4A359] uppercase rtl:tracking-normal">
              {t.contactPage.kicker}
            </p>
            <h1 className="mt-2 font-editorial text-4xl font-semibold tracking-tight text-[#FAFAF8] sm:text-5xl [text-wrap:balance]">
              {t.contactPage.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              {t.contactPage.lead}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#FAFAF8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-px border border-slate-200 bg-slate-200 lg:grid-cols-12">
            {/* Direct Contact Channels */}
            <div className="lg:col-span-5 bg-white p-6 sm:p-8">
              <h2 className="font-editorial text-2xl font-semibold text-[#0F172A]">
                {t.contactPage.directChannelsTitle}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#0A2558]">
                {VERIFIED_CONTACT.founderName} — {t.founderPage.role}
              </p>

              <dl className="mt-6 space-y-5 border-t border-slate-200 pt-5 text-sm">
                <div>
                  <dt className="font-mono-data text-[11px] tracking-[0.08em] text-slate-500 uppercase rtl:tracking-normal">
                    {t.contactPage.emailLabel}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${VERIFIED_CONTACT.email}`}
                      className="inline-flex items-center gap-2 font-semibold text-[#0A2558] hover:underline break-all"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{VERIFIED_CONTACT.email}</span>
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="font-mono-data text-[11px] tracking-[0.08em] text-slate-500 uppercase rtl:tracking-normal">
                    {t.contactPage.whatsappLabel}
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap items-center gap-3">
                    <span className="font-mono-data text-sm font-semibold text-[#0F172A] tabular-nums" dir="ltr">
                      {VERIFIED_CONTACT.whatsappDisplay}
                    </span>
                    <a
                      href={VERIFIED_CONTACT.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[#0A2558] bg-[#0A2558] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#133475]"
                    >
                      <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.contactPage.whatsappAction}</span>
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="font-mono-data text-[11px] tracking-[0.08em] text-slate-500 uppercase rtl:tracking-normal">
                    {t.contactPage.wechatLabel}
                  </dt>
                  <dd className="mt-1 space-y-1">
                    <span className="block font-mono-data text-sm font-semibold text-[#0F172A] tabular-nums" dir="ltr">
                      {VERIFIED_CONTACT.wechatId}
                    </span>
                    <p className="text-xs leading-relaxed text-slate-500">
                      {t.contactPage.wechatNote}
                    </p>
                  </dd>
                </div>

                <div>
                  <dt className="font-mono-data text-[11px] tracking-[0.08em] text-slate-500 uppercase rtl:tracking-normal">
                    {t.contactPage.linkedinLabel}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={VERIFIED_CONTACT.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#0A2558] hover:underline"
                    >
                      <span>linkedin.com/in/adem-filali-ing</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="font-mono-data text-[11px] tracking-[0.08em] text-slate-500 uppercase rtl:tracking-normal">
                    {t.contactPage.portfolioLabel}
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap gap-3 text-xs">
                    <a
                      href={VERIFIED_CONTACT.portfolioEnUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#0A2558] underline underline-offset-4"
                    >
                      <span>ademfilali.github.io/en/</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <a
                      href={VERIFIED_CONTACT.portfolioZhUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#0A2558] underline underline-offset-4"
                    >
                      <span>ademfilali.github.io/zh-hans/</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Structured Inquiry Form (Zero-Cost Email / WhatsApp / Clipboard Dispatch) */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-8">
              <form onSubmit={handleMailto} noValidate>
                <h2 className="font-editorial text-2xl font-semibold text-[#0F172A]">
                  {t.contactPage.formTitle}
                </h2>
                <p className="mt-2 border-y border-slate-200 bg-[#FAFAF8] px-4 py-3 text-xs leading-relaxed text-slate-600">
                  {t.contactPage.formNotice}
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-semibold text-slate-700">
                      {t.contactPage.fields.fullName} *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder={t.contactPage.placeholders.fullName}
                      className="mt-1.5 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0A2558] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="organization" className="block text-xs font-semibold text-slate-700">
                      {t.contactPage.fields.organization}
                    </label>
                    <input
                      id="organization"
                      type="text"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder={t.contactPage.placeholders.organization}
                      className="mt-1.5 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0A2558] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-slate-700">
                      {t.contactPage.fields.email} *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={t.contactPage.placeholders.email}
                      className="mt-1.5 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0A2558] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="country" className="block text-xs font-semibold text-slate-700">
                      {t.contactPage.fields.country}
                    </label>
                    <input
                      id="country"
                      type="text"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      placeholder={t.contactPage.placeholders.country}
                      className="mt-1.5 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0A2558] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="subject" className="block text-xs font-semibold text-slate-700">
                      {t.contactPage.fields.subject}
                    </label>
                    <input
                      id="subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder={t.contactPage.placeholders.subject}
                      className="mt-1.5 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0A2558] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="block text-xs font-semibold text-slate-700">
                      {t.contactPage.fields.message} *
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={t.contactPage.placeholders.message}
                      className="mt-1.5 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0A2558] focus:outline-none"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p role="alert" className="mt-4 border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-800">
                    {errorMsg}
                  </p>
                )}

                {statusMsg && !errorMsg && (
                  <p role="status" className="mt-4 border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-medium text-[#0A2558]">
                    {statusMsg}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 border border-[#0A2558] bg-[#0A2558] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#133475]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{t.contactPage.submitEmailBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-[#0A2558] bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2558] transition-colors hover:bg-slate-50"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>{t.contactPage.submitWhatsappBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-[#0A2558]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{copied ? t.contactPage.copiedConfirm : t.contactPage.copySummaryBtn}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
