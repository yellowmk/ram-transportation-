'use client';
import React, { useState } from 'react';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
}

export default function Booking() {
  const [formState, setFormState] = useState<FormState>('idle');
  const [errors, setErrors] = useState<FormErrors>({});

  function validate(data: FormData): FormErrors {
    const errs: FormErrors = {};
    const name = (data.get('name') as string).trim();
    const phone = (data.get('phone') as string).trim();
    const service = (data.get('service') as string).trim();

    if (!name) errs.name = 'Full name is required.';

    if (!phone) {
      errs.phone = 'Phone number is required.';
    } else if (!/^\(?\d{3}\)?[\s\-.]?\d{3}[\s\-.]?\d{4}$/.test(phone.replace(/\s/g, ''))) {
      errs.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (!service) errs.service = 'Please select a service.';

    return errs;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const errs = validate(formData);

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setFormState('submitting');

    const name    = (formData.get('name')    as string).trim();
    const phone   = (formData.get('phone')   as string).trim();
    const service = (formData.get('service') as string).trim();
    const message = (formData.get('message') as string).trim();

    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nService: ${service}\n\n${message || '(No additional message)'}`
    );
    const subject = encodeURIComponent(`Ride Request – ${service} – ${name}`);
    const mailto  = `mailto:RamTransportation35@gmail.com?subject=${subject}&body=${body}`;

    // Open email client — if it opens, consider success
    try {
      window.location.href = mailto;
      // Short delay before showing success so the mailto can launch
      setTimeout(() => setFormState('success'), 500);
    } catch {
      setFormState('error');
    }
  }

  if (formState === 'success') {
    return (
      <section id="contact" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex w-20 h-20 rounded-full bg-green-100 items-center justify-center mb-6 mx-auto">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-black text-ram-navy mb-3">Request Sent!</h2>
          <p className="text-gray-500 text-lg max-w-md mx-auto mb-2">
            Your email client should have opened with your request pre-filled.
          </p>
          <p className="text-gray-400 text-sm mb-8">
            Prefer to call? Reach us directly at{' '}
            <a href="tel:7404120620" className="text-ram-blue font-semibold hover:underline">(740) 412-0620</a>
          </p>
          <button
            onClick={() => setFormState('idle')}
            className="bg-ram-blue hover:bg-ram-blue-dark text-white font-bold px-8 py-3 rounded-lg transition-all"
          >
            Send Another Request
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-ram-blue font-bold text-sm uppercase tracking-widest">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-ram-navy mt-3 mb-4">
            Book Your Ride
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Ready to schedule a trip? Contact us by phone, email, or fill out
            the form below and we&apos;ll get back to you promptly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact cards */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="w-12 h-12 rounded-lg bg-ram-blue/10 text-ram-blue flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              </div>
              <h3 className="font-bold text-ram-navy mb-1">Phone</h3>
              <a href="tel:7404120620" className="text-ram-blue font-semibold text-lg hover:underline">
                (740) 412-0620
              </a>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="w-12 h-12 rounded-lg bg-ram-blue/10 text-ram-blue flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </div>
              <h3 className="font-bold text-ram-navy mb-1">Email</h3>
              <a href="mailto:RamTransportation35@gmail.com" className="text-ram-blue font-semibold hover:underline break-all">
                RamTransportation35@gmail.com
              </a>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="w-12 h-12 rounded-lg bg-ram-blue/10 text-ram-blue flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <h3 className="font-bold text-ram-navy mb-1">Address</h3>
              <p className="text-gray-600">
                118 E Main St<br />
                Circleville, OH 43113
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            {formState === 'error' && (
              <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                Something went wrong. Please call us directly at{' '}
                <a href="tel:7404120620" className="font-semibold underline">(740) 412-0620</a>.
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-ram-navy mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    className={`w-full px-4 py-3 rounded-lg border outline-none transition-all text-gray-800 ${
                      errors.name
                        ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                        : 'border-gray-200 focus:border-ram-blue focus:ring-2 focus:ring-ram-blue/20'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-500">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-ram-navy mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="(740) 000-0000"
                    className={`w-full px-4 py-3 rounded-lg border outline-none transition-all text-gray-800 ${
                      errors.phone
                        ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                        : 'border-gray-200 focus:border-ram-blue focus:ring-2 focus:ring-ram-blue/20'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-red-500">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-ram-navy mb-2">
                  Service Needed <span className="text-red-500">*</span>
                </label>
                <select
                  id="service"
                  name="service"
                  className={`w-full px-4 py-3 rounded-lg border outline-none transition-all text-gray-800 ${
                    errors.service
                      ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                      : 'border-gray-200 focus:border-ram-blue focus:ring-2 focus:ring-ram-blue/20'
                  }`}
                >
                  <option value="">Select a service</option>
                  <option value="Medical Transport">Medical Transport</option>
                  <option value="School Shuttle">School Shuttle</option>
                  <option value="Airport Transfer">Airport Transfer</option>
                  <option value="Out-of-State Travel">Out-of-State Travel</option>
                  <option value="Other">Other</option>
                </select>
                {errors.service && (
                  <p className="mt-1.5 text-xs text-red-500">{errors.service}</p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-ram-navy mb-2">
                  Message <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell us about your transportation needs, pickup/drop-off locations, dates, etc."
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-ram-blue focus:ring-2 focus:ring-ram-blue/20 outline-none transition-all resize-none text-gray-800"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <button
                  type="submit"
                  disabled={formState === 'submitting'}
                  className="bg-ram-gold hover:bg-ram-gold-dark text-ram-navy font-bold px-8 py-4 rounded-lg text-lg transition-all shadow-lg hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {formState === 'submitting' ? 'Opening email…' : 'Send Request'}
                </button>
                <p className="text-xs text-gray-400">
                  Or call us directly at{' '}
                  <a href="tel:7404120620" className="text-ram-blue font-semibold hover:underline">
                    (740) 412-0620
                  </a>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
