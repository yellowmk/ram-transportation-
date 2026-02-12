'use client';
import React from 'react';

const vehicles = [
  {
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" /></svg>
    ),
    title: 'Non-Emergency Medical Vans',
    desc: 'Specially equipped for comfort and accessibility. Perfect for dialysis, therapy sessions, and doctor visits.',
    features: ['Wheelchair accessible', 'Comfortable seating', 'Climate controlled'],
  },
  {
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
    ),
    title: 'Sedans & SUVs',
    desc: 'Clean, comfortable vehicles for individual and small-group transportation to appointments and airports.',
    features: ['Professional drivers', 'Camera surveillance', 'Well maintained'],
  },
  {
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
    ),
    title: 'Multi-Passenger Shuttles',
    desc: 'High-capacity vehicles for school runs, group events, and large party transportation.',
    features: ['Up to 9 passengers', 'School certified', 'GPS tracked'],
  },
  {
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
    ),
    title: 'Wheelchair Accessible Bus',
    desc: 'Fully ADA-compliant bus with wheelchair lifts. Accommodates 3 wheelchairs plus 4-5 additional passengers.',
    features: ['ADA compliant', 'Wheelchair lifts', 'Spacious interior'],
  },
];

export default function Fleet() {
  return (
    <section id="fleet" className="py-24 bg-ram-navy">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-ram-gold font-bold text-sm uppercase tracking-widest">
            Our Fleet
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-3 mb-4">
            Modern, Safe & Ready
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Nearly 40 vehicles kept clean and well-maintained at all times,
            ranging from sedans to wheelchair-accessible buses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {vehicles.map((v, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-xl bg-ram-gold/10 text-ram-gold flex items-center justify-center flex-shrink-0 group-hover:bg-ram-gold group-hover:text-ram-navy transition-colors">
                  {v.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">{v.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">{v.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {v.features.map((f, j) => (
                      <span
                        key={j}
                        className="text-xs font-medium bg-ram-blue/20 text-ram-gold/80 px-3 py-1 rounded-full border border-ram-blue/30"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
