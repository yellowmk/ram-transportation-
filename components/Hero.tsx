'use client';
import React from 'react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center overflow-hidden bg-ram-navy"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/images/ram-logo.jpg')",
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-ram-navy/95 via-ram-navy/80 to-ram-navy/60" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-ram-gold/10 border border-ram-gold/30 rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 bg-ram-gold rounded-full animate-pulse" />
            <span className="text-ram-gold text-sm font-semibold">
              Serving Ohio Since Day One
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
            Safe & Reliable{' '}
            <span className="text-ram-gold">Transportation</span>{' '}
            You Can Trust
          </h1>

          <p className="text-xl text-gray-300 leading-relaxed mb-10 max-w-xl">
            Non-emergency medical transport, school shuttles, and airport
            transfers across Circleville, Pickaway County, and all of Ohio.
            Nearly 40 vehicles ready to serve you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-ram-gold hover:bg-ram-gold-dark text-ram-navy font-bold px-8 py-4 rounded-lg text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Book a Ride
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </a>
            <a
              href="tel:7404120620"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white text-white font-bold px-8 py-4 rounded-lg text-lg transition-all hover:bg-white/10"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              (740) 412-0620
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-14 flex flex-wrap gap-8 items-center">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-ram-gold/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-ram-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <div>
                <p className="text-white font-bold text-sm">ODOT Certified</p>
                <p className="text-gray-400 text-xs">Licensed & Insured</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-ram-gold/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-ram-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
              </div>
              <div>
                <p className="text-white font-bold text-sm">Camera Equipped</p>
                <p className="text-gray-400 text-xs">Every Vehicle</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-ram-gold/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-ram-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <div>
                <p className="text-white font-bold text-sm">24/7 Service</p>
                <p className="text-gray-400 text-xs">Always Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
