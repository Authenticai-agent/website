import React from 'react';
import Logo from '../Logo';

export default function DashboardFooter() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="bg-brand-purple rounded-lg px-3 py-2">
            <Logo size={24} />
          </div>
          <div className="text-sm text-center">
            <p>© 2025 Authenticai. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
