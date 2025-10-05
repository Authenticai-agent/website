import React from 'react';
import { useState } from 'react';
import { Menu, X, User, LogOut, ArrowLeft } from 'lucide-react';
import Logo from '../Logo';
import DashboardHeader from './DashboardHeader';
import RiskCards from './RiskCards';
import AirQualityCard from './AirQualityCard';
import PlanCards from './PlanCards';
import TomorrowOutlook from './TomorrowOutlook';
import RiskTrend from './RiskTrend';
import LungEnergyMeter from './LungEnergyMeter';
import MoodTracker from './MoodTracker';
import DidYouKnow from './DidYouKnow';
import DailyBriefing from './DailyBriefing';
import DashboardFooter from './DashboardFooter';

interface DashboardProps {
  onBack: () => void;
}

export default function Dashboard({ onBack }: DashboardProps) {
  const handleNavigateToAirQuality = () => {
    // For now, we'll just show an alert since we don't have a separate air quality page
    alert('Air Quality detailed view - Coming Soon!');
  };
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-bg via-purple-50 to-yellow-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <button
                onClick={onBack}
                className="flex items-center gap-2 text-slate-600 hover:text-brand-purple transition-colors"
              >
                <ArrowLeft size={20} />
                <span className="text-sm font-medium">Back to Website</span>
              </button>

              <div className="bg-brand-purple rounded-lg px-3 py-2">
                <Logo size={28} />
              </div>

              <div className="hidden md:flex items-center gap-6">
                <button className="text-brand-purple font-semibold hover:opacity-80 transition-colors">
                  Dashboard
                </button>
                <button
                  onClick={() => onNavigate('airquality')}
                  className="text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Air Quality
                </button>
                <button className="text-slate-600 hover:text-slate-900 transition-colors">
                  Privacy
                </button>
                <button className="text-slate-600 hover:text-slate-900 transition-colors">
                  FAQ
                </button>
                <button className="text-slate-600 hover:text-slate-900 transition-colors">
                  Premium Features
                </button>
                <button className="px-4 py-2 bg-gradient-to-r from-brand-purple to-brand-yellow text-white rounded-full text-sm font-semibold hover:shadow-lg transition-all">
                  Upgrade (Coming Soon)
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 hover:bg-slate-100 px-3 py-2 rounded-lg transition-colors"
                >
                  <User size={20} className="text-slate-600" />
                  <span className="text-sm text-slate-700 hidden sm:block">Test</span>
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-slate-200 py-2">
                    <button className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center gap-2">
                      <User size={16} />
                      Profile
                    </button>
                    <button
                      onClick={onBack}
                      className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center gap-2"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <div className="md:hidden border-t border-slate-200 py-4 space-y-2">
              <button className="block w-full text-left px-4 py-2 text-brand-purple font-semibold">
                Dashboard
              </button>
              <button
                onClick={() => onNavigate('airquality')}
                className="block w-full text-left px-4 py-2 text-slate-600"
              >
                Air Quality
              </button>
              <button className="block w-full text-left px-4 py-2 text-slate-600">
                Privacy
              </button>
              <button className="block w-full text-left px-4 py-2 text-slate-600">
                FAQ
              </button>
              <button className="block w-full text-left px-4 py-2 text-slate-600">
                Premium Features
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DashboardHeader />

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <RiskCards />
          <AirQualityCard onNavigate={handleNavigateToAirQuality} />
          <PlanCards />
        </div>

        <TomorrowOutlook />
        <RiskTrend />

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <LungEnergyMeter />
          <MoodTracker />
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <DidYouKnow />
          <DailyBriefing />
        </div>

      </div>

      <DashboardFooter />
    </div>
  );
}
