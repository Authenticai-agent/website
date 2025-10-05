import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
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
import AirQualityPage from './components/dashboard/AirQualityPage';
import './App.css';

// Navigation wrapper component to handle routing
function AppRoutes() {
  const navigate = useNavigate();

  const handleEnterApp = () => navigate('/dashboard');
  const handleViewInvestorDeck = () => navigate('/investor-deck');
  const handleViewFAQ = () => navigate('/faq');
  const handleViewTerms = () => navigate('/terms');
  const handleViewPrivacy = () => navigate('/privacy');
  const handleViewSupport = () => navigate('/support');
  const handleViewSecurity = () => navigate('/security');
  const handleViewAccessibility = () => navigate('/accessibility');
  const handleViewHIPAANotice = () => navigate('/hipaa-notice');
  const handleViewContact = () => navigate('/contact');
  const handleBack = () => navigate('/');
  const handleNavigateToAirQuality = () => navigate('/airquality');

  return (
    <Routes>
      <Route path="/" element={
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
      } />
      <Route path="/dashboard" element={<Dashboard onBack={handleBack} onNavigateToAirQuality={handleNavigateToAirQuality} />} />
      <Route path="/airquality" element={<AirQualityPage onNavigate={(view) => {
        if (view === 'landing') handleBack();
        if (view === 'dashboard') navigate('/dashboard');
        if (view === 'airquality') navigate('/airquality');
      }} />} />
      <Route path="/investor-deck" element={<InvestorDeck onBack={handleBack} />} />
      <Route path="/faq" element={<FAQ onBack={handleBack} />} />
      <Route path="/terms" element={<Terms onBack={handleBack} />} />
      <Route path="/privacy" element={<PrivacyPolicy onBack={handleBack} />} />
      <Route path="/support" element={<Support onBack={handleBack} />} />
      <Route path="/security" element={<Security onBack={handleBack} />} />
      <Route path="/accessibility" element={<Accessibility onBack={handleBack} />} />
      <Route path="/hipaa-notice" element={<HIPAANotice onBack={handleBack} />} />
      <Route path="/contact" element={<Contact onBack={handleBack} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <AppRoutes />
      </div>
    </Router>
  );
}

export default App;
