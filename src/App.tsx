import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import Dashboard from './components/dashboard/Dashboard';
import InvestorDeck from './components/InvestorDeck';
import FAQ from './components/FAQ';
import Terms from './components/Terms';
import PrivacyPolicy from './components/PrivacyPolicy';
import Support from './components/Support';
import Security from './components/Security';
import Accessibility from './components/Accessibility';
import HIPAANotice from './components/HIPAANotice';
import Contact from './components/Contact';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');

  const handleEnterApp = () => {
    setCurrentPage('dashboard');
  };

  const handleViewInvestorDeck = () => {
    setCurrentPage('investor-deck');
  };

  const handleViewFAQ = () => {
    setCurrentPage('faq');
  };

  const handleViewTerms = () => {
    setCurrentPage('terms');
  };

  const handleViewPrivacy = () => {
    setCurrentPage('privacy');
  };

  const handleViewSupport = () => {
    setCurrentPage('support');
  };

  const handleViewSecurity = () => {
    setCurrentPage('security');
  };

  const handleViewAccessibility = () => {
    setCurrentPage('accessibility');
  };

  const handleViewHIPAANotice = () => {
    setCurrentPage('hipaa-notice');
  };

  const handleViewContact = () => {
    setCurrentPage('contact');
  };

  const handleBack = () => {
    setCurrentPage('landing');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return (
          <LandingPage
            onEnterApp={handleEnterApp}
            onViewInvestorDeck={handleViewInvestorDeck}
            onViewFAQ={handleViewFAQ}
            onViewTerms={handleViewTerms}
            onViewPrivacy={handleViewPrivacy}
            onViewSupport={handleViewSupport}
            onViewSecurity={handleViewSecurity}
            onViewAccessibility={handleViewAccessibility}
            onViewHIPAANotice={handleViewHIPAANotice}
            onViewContact={handleViewContact}
          />
        );
      case 'dashboard':
        return <Dashboard onBack={handleBack} />;
      case 'investor-deck':
        return <InvestorDeck onBack={handleBack} />;
      case 'faq':
        return <FAQ onBack={handleBack} />;
      case 'terms':
        return <Terms onBack={handleBack} />;
      case 'privacy':
        return <PrivacyPolicy onBack={handleBack} />;
      case 'support':
        return <Support onBack={handleBack} />;
      case 'security':
        return <Security onBack={handleBack} />;
      case 'accessibility':
        return <Accessibility onBack={handleBack} />;
      case 'hipaa-notice':
        return <HIPAANotice onBack={handleBack} />;
      case 'contact':
        return <Contact onBack={handleBack} />;
      default:
        return (
          <LandingPage
            onEnterApp={handleEnterApp}
            onViewInvestorDeck={handleViewInvestorDeck}
            onViewFAQ={handleViewFAQ}
            onViewTerms={handleViewTerms}
            onViewPrivacy={handleViewPrivacy}
            onViewSupport={handleViewSupport}
            onViewSecurity={handleViewSecurity}
            onViewAccessibility={handleViewAccessibility}
            onViewHIPAANotice={handleViewHIPAANotice}
            onViewContact={handleViewContact}
          />
        );
    }
  };

  return (
    <Router>
      <div className="App">
        {renderCurrentPage()}
      </div>
    </Router>
  );
}

export default App;
