'use client';
import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import About from '../components/About';
import Fleet from '../components/Fleet';
import Areas from '../components/Areas';
import Booking from '../components/Booking';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Fleet />
      <Areas />
      <Booking />
      <Footer />
    </>
  );
}
