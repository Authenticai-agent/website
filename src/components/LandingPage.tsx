import React from 'react';
import { useState, useEffect } from 'react';
import Hero from './Hero';
import InvisibleCrisis from './InvisibleCrisis';
import HowItWorks from './HowItWorks';
import Features from './Features';
import ForEveryBreath from './ForEveryBreath';
import Privacy from './Privacy';
import Partners from './Partners';
import AboutUs from './AboutUs';
import Story from './Story';
import Contact from './Contact';
import Footer from './Footer';

interface LandingPageProps {
  onEnterApp: () => void;
  onViewInvestorDeck: () => void;
  onViewFAQ: () => void;
  onViewTerms: () => void;
  onViewPrivacy: () => void;
  onViewHIPAA: () => void;
  onViewSecurity: () => void;
  onViewAccessibility: () => void;
}

export default function LandingPage({ onEnterApp, onViewInvestorDeck, onViewFAQ, onViewTerms, onViewPrivacy, onViewHIPAA, onViewSecurity, onViewAccessibility }: LandingPageProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Hero scrolled={scrolled} onEnterApp={onEnterApp} />
      <InvisibleCrisis />
      <HowItWorks />
      <Features />
      <ForEveryBreath />
      <Privacy />
      <Partners onViewInvestorDeck={onViewInvestorDeck} />
      <AboutUs />
      <Story />
      <Contact onViewFAQ={onViewFAQ} />
      <Footer onViewFAQ={onViewFAQ} onViewTerms={onViewTerms} onViewPrivacy={onViewPrivacy} onViewHIPAA={onViewHIPAA} onViewSecurity={onViewSecurity} onViewAccessibility={onViewAccessibility} />
    </div>
  );
}
