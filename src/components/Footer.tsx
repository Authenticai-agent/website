import React from 'react';
import Logo from './Logo';

interface FooterProps {
  onViewFAQ?: () => void;
  onViewTerms?: () => void;
  onViewPrivacy?: () => void;
  onViewHIPAA?: () => void;
  onViewSecurity?: () => void;
  onViewAccessibility?: () => void;
}

export default function Footer({ onViewFAQ, onViewTerms, onViewPrivacy, onViewHIPAA, onViewSecurity, onViewAccessibility }: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <div className="bg-brand-purple rounded-lg px-3 py-2">
            <Logo size={28} />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            {onViewFAQ && (
              <button onClick={onViewFAQ} className="hover:text-brand-yellow transition-colors font-semibold">
                FAQ
              </button>
            )}
            {onViewTerms ? (
              <button onClick={onViewTerms} className="hover:text-brand-yellow transition-colors">
                Terms of Service
              </button>
            ) : (
              <a href="#terms" className="hover:text-brand-yellow transition-colors">Terms of Service</a>
            )}
            {onViewPrivacy ? (
              <button onClick={onViewPrivacy} className="hover:text-brand-yellow transition-colors">
                Privacy Policy
              </button>
            ) : (
              <a href="#privacy" className="hover:text-brand-yellow transition-colors">Privacy Policy</a>
            )}
            {onViewHIPAA ? (
              <button onClick={onViewHIPAA} className="hover:text-brand-yellow transition-colors">
                HIPAA Notice
              </button>
            ) : (
              <a href="#hipaa" className="hover:text-brand-yellow transition-colors">HIPAA Notice</a>
            )}
            {onViewSecurity ? (
              <button onClick={onViewSecurity} className="hover:text-brand-yellow transition-colors">
                Security
              </button>
            ) : (
              <a href="#security" className="hover:text-brand-yellow transition-colors">Security</a>
            )}
            {onViewAccessibility ? (
              <button onClick={onViewAccessibility} className="hover:text-brand-yellow transition-colors">
                Accessibility
              </button>
            ) : (
              <a href="#accessibility" className="hover:text-brand-yellow transition-colors">Accessibility</a>
            )}
          </div>
        </div>
        <div className="text-center space-y-2 text-sm">
          <p>© 2025 Authenticai. All rights reserved.</p>
          <p className="text-brand-purple font-semibold">Powered by Authentic Intelligence.</p>
        </div>
      </div>
    </footer>
  );
}
