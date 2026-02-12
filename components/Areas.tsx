'use client';
import React from 'react';

const areas = [
  { name: 'Circleville', type: 'Home Base' },
  { name: 'Pickaway County', type: 'Primary' },
  { name: 'Ross County', type: 'Primary' },
  { name: 'Columbus', type: 'Metro' },
  { name: 'Cincinnati', type: 'Metro' },
  { name: 'Cleveland', type: 'Metro' },
  { name: 'Indiana', type: 'Out of State' },
  { name: 'Kentucky', type: 'Out of State' },
  { name: 'West Virginia', type: 'Out of State' },
];

export default function Areas() {
  return (
    <section id="areas" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <span className="text-ram-blue font-bold text-sm uppercase tracking-widest">
              Coverage
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-ram-navy mt-3 mb-4">
              Areas We Serve
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Based in Circleville, Ohio, we proudly serve communities across
              the state and beyond. From local medical appointments to
              out-of-state trips, we&apos;ve got you covered.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-ram-blue hover:bg-ram-blue-dark text-white font-bold px-6 py-3 rounded-lg transition-all"
            >
              Check Your Area
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </a>
          </div>

          {/* Right – area grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {areas.map((a, i) => (
              <div
                key={i}
                className="bg-gray-50 border border-gray-100 rounded-xl p-5 text-center hover:shadow-md hover:border-ram-blue/20 transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-ram-blue/10 flex items-center justify-center mx-auto mb-3">
                  <svg className="w-5 h-5 text-ram-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <p className="font-bold text-ram-navy text-sm">{a.name}</p>
                <p className="text-xs text-gray-400 mt-1">{a.type}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
