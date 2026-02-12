'use client';
import React from 'react';

export default function Booking() {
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
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const name = formData.get('name');
                const phone = formData.get('phone');
                const service = formData.get('service');
                const message = formData.get('message');
                const body = `Name: ${name}%0APhone: ${phone}%0AService: ${service}%0A%0A${message}`;
                window.location.href = `mailto:RamTransportation35@gmail.com?subject=Ride Request from ${name}&body=${body}`;
              }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-ram-navy mb-2">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-ram-blue focus:ring-2 focus:ring-ram-blue/20 outline-none transition-all text-gray-800"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-ram-navy mb-2">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="(740) 000-0000"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-ram-blue focus:ring-2 focus:ring-ram-blue/20 outline-none transition-all text-gray-800"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-ram-navy mb-2">
                  Service Needed
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-ram-blue focus:ring-2 focus:ring-ram-blue/20 outline-none transition-all text-gray-800"
                >
                  <option value="">Select a service</option>
                  <option value="Medical Transport">Medical Transport</option>
                  <option value="School Shuttle">School Shuttle</option>
                  <option value="Airport Transfer">Airport Transfer</option>
                  <option value="Out-of-State Travel">Out-of-State Travel</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-ram-navy mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell us about your transportation needs, pickup/drop-off locations, dates, etc."
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-ram-blue focus:ring-2 focus:ring-ram-blue/20 outline-none transition-all resize-none text-gray-800"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto bg-ram-gold hover:bg-ram-gold-dark text-ram-navy font-bold px-8 py-4 rounded-lg text-lg transition-all shadow-lg hover:shadow-xl"
              >
                Send Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
