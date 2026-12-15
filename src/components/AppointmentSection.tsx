import React, { useMemo, useState } from 'react';
import { Phone, MapPin, Clock, CheckCircle2, MessageCircle, AlertCircle } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { TypewriterText } from './TypewriterText';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  patientType: 'New' | 'Existing';
  preferredDate: string;
  preferredTime: string;
  concern: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  preferredDate?: string;
  preferredTime?: string;
  concern?: string;
}

const TIME_SLOTS = [
  'Morning (10:00 AM – 1:00 PM)',
  'Afternoon (1:00 PM – 4:00 PM)',
  'Evening (4:00 PM – 8:00 PM)',
  'Flexible / Any Available Slot',
];

export const AppointmentSection: React.FC = () => {
  const todayIso = useMemo(() => new Date().toISOString().split('T')[0], []);

  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    patientType: 'New',
    preferredDate: '',
    preferredTime: '',
    concern: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<FormState | null>(null);

  const validate = (state: FormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!state.fullName.trim() || state.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!state.email.trim() || !emailRegex.test(state.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const digitsOnly = state.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile or phone number.';
    }

    if (!state.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred appointment date.';
    }

    if (!state.preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred time window.';
    }

    if (!state.concern.trim() || state.concern.trim().length < 5) {
      nextErrors.concern = 'Please share a brief note about your dental concern.';
    }

    return nextErrors;
  };

  const buildWhatsAppHref = (state: FormState) => {
    const lines = [
      `Hello SK Aura Dental, I would like to enquire about an appointment.`,
      state.fullName ? `Name: ${state.fullName.trim()}` : null,
      state.phone ? `Phone: ${state.phone.trim()}` : null,
      state.email ? `Email: ${state.email.trim()}` : null,
      `Patient Type: ${state.patientType} Patient`,
      state.preferredDate ? `Preferred Date: ${state.preferredDate}` : null,
      state.preferredTime ? `Preferred Time: ${state.preferredTime}` : null,
      state.concern ? `Dental Concern: ${state.concern.trim()}` : null,
    ].filter(Boolean);

    const text = encodeURIComponent(lines.join('\n'));
    return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${text}`;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmittedEnquiry(null);
      return;
    }
    setSubmittedEnquiry({ ...form });
  };

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="book-appointment" className="py-16 sm:py-20 lg:py-24 bg-white border-b border-[#DCE5E4]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] text-[#0D6E6E]">
            <TypewriterText text="WORK SCHEDULE & CONSULTATION ENQUIRY" variant="eyebrow" />
          </p>
          <h2 className="mt-3 font-display text-[1.85rem] sm:text-[2.45rem] leading-[1.16] font-semibold tracking-tight text-[#0F292E] text-balance">
            <TypewriterText text="Book Your Dental Consultation Today" variant="heading" />
          </h2>
          <p className="mt-4 text-base leading-[1.65] text-[#42575B]">
            <TypewriterText
              text="Contact SK Aura Dental to discuss your dental concerns and enquire about appointment availability."
              variant="body"
            />
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <aside className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[#0F292E] text-white space-y-6">
            <div>
              <h3 className="font-display text-2xl font-semibold text-white">
                <TypewriterText text="Clinic Schedule & Details" variant="heading" />
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#D2DFE1]">
                <TypewriterText
                  text="Appointments are scheduled subject to confirmation by the clinic team."
                  variant="body"
                />
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/15 text-sm">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#D7B98A] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-white">Clinic Opening Information</div>
                  <p className="mt-1 text-[#D2DFE1] leading-relaxed">
                    <TypewriterText
                      text="Google listing indicates Closed and opens at 10:00 AM on Wednesday. Please call to confirm full consultation hours for your preferred day."
                      variant="body"
                    />
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#D7B98A] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-white">Phone Enquiry</div>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="mt-1 inline-block text-[#D7B98A] hover:underline font-medium tabular-nums"
                  >
                    <TypewriterText text={CLINIC_INFO.phoneDisplay} variant="label" inline />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D7B98A] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-white">Location</div>
                  <p className="mt-1 text-[#D2DFE1] leading-relaxed">
                    <TypewriterText text={CLINIC_INFO.address} variant="body" />
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/10 border border-white/15">
              <p className="text-xs leading-relaxed text-[#E3ECEE]">
                <TypewriterText
                  text="Prefer instant messaging? Fill in your details or tap below to send an appointment enquiry directly via WhatsApp."
                  variant="body"
                />
              </p>
              <a
                href={buildWhatsAppHref(form)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg text-sm font-semibold bg-[#D7B98A] text-[#0F292E] hover:bg-[#E4C99F] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <TypewriterText text="Enquire via WhatsApp" variant="label" inline />
              </a>
            </div>
          </aside>

          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#F8FAF9] border border-[#DCE5E4]">
            {submittedEnquiry && (
              <div
                role="status"
                aria-live="polite"
                className="mb-6 p-5 rounded-xl bg-white border border-[#0D6E6E]/40 text-[#0F292E]"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0D6E6E] mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-display text-lg font-semibold text-[#0F292E]">
                      Enquiry Prepared — Pending Clinic Confirmation
                    </h4>
                    <p className="mt-1 text-sm text-[#42575B] leading-relaxed">
                      Thank you, {submittedEnquiry.fullName}. Your appointment request for{' '}
                      <span className="font-medium tabular-nums">{submittedEnquiry.preferredDate}</span> (
                      {submittedEnquiry.preferredTime}) is not confirmed until SK Aura Dental confirms slot
                      availability. You can send these exact details to our WhatsApp desk or call{' '}
                      <a href={CLINIC_INFO.phoneHref} className="font-semibold text-[#0D6E6E] underline tabular-nums">
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href={buildWhatsAppHref(submittedEnquiry)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg text-xs font-semibold text-white bg-[#0D6E6E] hover:bg-[#0A5454] transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        Send Enquiry on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedEnquiry(null)}
                        className="inline-flex items-center px-4 py-2.5 min-h-[42px] rounded-lg text-xs font-semibold text-[#354B4F] border border-[#C6D5D3] bg-white hover:bg-[#EEF3F2] transition-colors whitespace-nowrap"
                      >
                        Edit Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="appt-full-name" className="block text-sm font-semibold text-[#0F292E] mb-1.5">
                    Full Name <span className="text-[#9E2A2B]">*</span>
                  </label>
                  <input
                    id="appt-full-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full px-4 py-3 min-h-[46px] rounded-lg bg-white border border-[#C6D5D3] text-sm text-[#1A2B2E] placeholder:text-[#7D9194] focus:outline-none focus:border-[#0D6E6E] focus:ring-2 focus:ring-[#0D6E6E]/20"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="appt-email" className="block text-sm font-semibold text-[#0F292E] mb-1.5">
                    Email Address <span className="text-[#9E2A2B]">*</span>
                  </label>
                  <input
                    id="appt-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-4 py-3 min-h-[46px] rounded-lg bg-white border border-[#C6D5D3] text-sm text-[#1A2B2E] placeholder:text-[#7D9194] focus:outline-none focus:border-[#0D6E6E] focus:ring-2 focus:ring-[#0D6E6E]/20"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="appt-phone" className="block text-sm font-semibold text-[#0F292E] mb-1.5">
                    Phone Number <span className="text-[#9E2A2B]">*</span>
                  </label>
                  <input
                    id="appt-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="e.g. 98300 00000"
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full px-4 py-3 min-h-[46px] rounded-lg bg-white border border-[#C6D5D3] text-sm text-[#1A2B2E] tabular-nums placeholder:text-[#7D9194] focus:outline-none focus:border-[#0D6E6E] focus:ring-2 focus:ring-[#0D6E6E]/20"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[#0F292E] mb-1.5">Patient Type</span>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-white border border-[#C6D5D3] rounded-lg min-h-[46px]">
                    {(['New', 'Existing'] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => updateField('patientType', type)}
                        className={`px-3 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
                          form.patientType === type
                            ? 'bg-[#0D6E6E] text-white'
                            : 'text-[#42575B] hover:text-[#0F292E]'
                        }`}
                      >
                        {type} Patient
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="appt-date" className="block text-sm font-semibold text-[#0F292E] mb-1.5">
                    Preferred Appointment Date <span className="text-[#9E2A2B]">*</span>
                  </label>
                  <input
                    id="appt-date"
                    type="date"
                    min={todayIso}
                    required
                    value={form.preferredDate}
                    onChange={(e) => updateField('preferredDate', e.target.value)}
                    aria-invalid={Boolean(errors.preferredDate)}
                    className="w-full px-4 py-3 min-h-[46px] rounded-lg bg-white border border-[#C6D5D3] text-sm text-[#1A2B2E] tabular-nums focus:outline-none focus:border-[#0D6E6E] focus:ring-2 focus:ring-[#0D6E6E]/20"
                  />
                  {errors.preferredDate && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.preferredDate}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="appt-time" className="block text-sm font-semibold text-[#0F292E] mb-1.5">
                    Preferred Appointment Time <span className="text-[#9E2A2B]">*</span>
                  </label>
                  <select
                    id="appt-time"
                    required
                    value={form.preferredTime}
                    onChange={(e) => updateField('preferredTime', e.target.value)}
                    aria-invalid={Boolean(errors.preferredTime)}
                    className="w-full px-4 py-3 min-h-[46px] rounded-lg bg-white border border-[#C6D5D3] text-sm text-[#1A2B2E] focus:outline-none focus:border-[#0D6E6E] focus:ring-2 focus:ring-[#0D6E6E]/20"
                  >
                    <option value="">Select preferred time window</option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  {errors.preferredTime && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.preferredTime}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="appt-concern" className="block text-sm font-semibold text-[#0F292E] mb-1.5">
                  Dental Concern / Message <span className="text-[#9E2A2B]">*</span>
                </label>
                <textarea
                  id="appt-concern"
                  rows={4}
                  required
                  value={form.concern}
                  onChange={(e) => updateField('concern', e.target.value)}
                  placeholder="Briefly describe your dental concern, symptoms, or consultation enquiry..."
                  aria-invalid={Boolean(errors.concern)}
                  className="w-full px-4 py-3 rounded-lg bg-white border border-[#C6D5D3] text-sm text-[#1A2B2E] placeholder:text-[#7D9194] focus:outline-none focus:border-[#0D6E6E] focus:ring-2 focus:ring-[#0D6E6E]/20"
                />
                {errors.concern && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]" role="alert">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.concern}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center px-6 py-3.5 min-h-[48px] rounded-lg text-sm font-semibold text-white bg-[#0D6E6E] hover:bg-[#0A5454] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
                >
                  <TypewriterText text="Make An Appointment" variant="label" inline />
                </button>

                <a
                  href={buildWhatsAppHref(form)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-lg text-sm font-semibold text-[#0F292E] bg-white hover:bg-[#EEF3F2] border border-[#C6D5D3] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#0D6E6E] shrink-0" aria-hidden="true" />
                  <TypewriterText text="WhatsApp Enquiry" variant="label" inline />
                </a>
              </div>

              <p className="text-xs text-[#526669] leading-relaxed">
                <TypewriterText
                  text="Submitting this form prepares an appointment enquiry. Your appointment time is confirmed only after verification by SK Aura Dental."
                  variant="label"
                />
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
