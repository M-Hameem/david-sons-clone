// Entry point for main shell. Sections are modularized in ./sections/*.jsx
import React from 'react';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Problem from './sections/Problem';
import RoiCalculator from './sections/RoiCalculator';
import LeadMagnet from './sections/LeadMagnet';
import Platform from './sections/Platform';
import CaseStudies from './sections/CaseStudies';
import ComparisonMatrix from './sections/ComparisonMatrix';
import DeliveryModel from './sections/DeliveryModel';
import About from './sections/About';
import WhyUs from './sections/WhyUs';
import AuditTool from './sections/AuditTool';
import Testimonials from './sections/Testimonials';
import FaqSection from './sections/FaqSection';
import Footer from './sections/Footer';
import Toasts from './components/Toasts';
import CookieBanner from './components/CookieBanner';
import FloatWa from './components/FloatWa';
import AuthModal from './components/AuthModal';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Problem />
      <RoiCalculator />
      <LeadMagnet />
      <Platform />
      <CaseStudies />
      <ComparisonMatrix />
      <DeliveryModel />
      <About />
      <WhyUs />
      <AuditTool />
      <Testimonials />
      <FaqSection />
      <Footer />
      <Toasts />
      <AuthModal />
      <FloatWa />
      <CookieBanner />
    </>
  );
}

export default App;
