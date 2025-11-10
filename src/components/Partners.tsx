import React from 'react';
import { Briefcase, Mail } from 'lucide-react';

interface PartnersProps {
  // No props needed for now
}

export default function Partners({ }: PartnersProps) {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Briefcase className="text-slate-700" size={36} />
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            For Wellness Partners
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            AuthenticAI pioneers the <span className="font-bold text-brand-purple">Connected Wellness Ecosystem</span> - merging therapy automation, wellness intelligence, and retreat management.
          </p>
        </div>

        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-12 text-white mb-12 shadow-2xl">
          <p className="text-2xl md:text-3xl font-semibold text-center leading-relaxed mb-8">
            We're building a future where therapy practices, wellness seekers, and retreat organizers can automate care and amplify outcomes.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="mailto:jura@authenticai.ai" className="px-8 py-4 bg-white text-slate-900 rounded-full text-lg font-semibold hover:bg-slate-50 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2">
              <Mail size={20} />
              Contact Founders
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
