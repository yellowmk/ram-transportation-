import React from 'react';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-ram-navy text-white">
      {/* CTA banner */}
      <div className="bg-ram-blue">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-black">
              Need a Ride? We&apos;re Here for You.
            </h3>
            <p className="text-blue-100 mt-1">
              Available 24/7 for all your transportation needs.
            </p>
          </div>
          <a
            href="tel:7404120620"
            className="flex items-center gap-2 bg-ram-gold hover:bg-ram-gold-dark text-ram-navy font-bold px-8 py-4 rounded-lg text-lg transition-all shadow-lg whitespace-nowrap"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            (740) 412-0620
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Image
              src="/images/logobest.png"
              alt="RAM Transportation LLC"
              width={160}
              height={53}
              className="h-28 w-auto object-contain mb-4"
            />
            <p className="text-gray-400 text-sm leading-relaxed">
              Reliable, safe, and dependable transportation services in Ohio and
              beyond. Proudly serving our communities.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold text-ram-gold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Services', 'About', 'Fleet', 'Areas', 'Contact'].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="text-gray-400 hover:text-white text-sm transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-ram-gold mb-4">Services</h4>
            <ul className="space-y-2">
              {[
                'Medical Transport',
                'School Shuttles',
                'Airport Transfers',
                'Out-of-State Travel',
                'Wheelchair Transport',
              ].map((service) => (
                <li key={service}>
                  <span className="text-gray-400 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-ram-gold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-ram-gold flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                118 E Main St<br />Circleville, OH 43113
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-5 h-5 text-ram-gold flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                <a href="tel:7404120620" className="hover:text-white transition-colors">(740) 412-0620</a>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-5 h-5 text-ram-gold flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                <a href="mailto:RamTransportation35@gmail.com" className="hover:text-white transition-colors break-all">
                  RamTransportation35@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} RAM Transportation LLC. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            USDOT #4092470 | Circleville, Ohio
          </p>
        </div>
      </div>
    </footer>
  );
}
