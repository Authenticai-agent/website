import React from 'react';
import { Mail, MessageCircle, Handshake } from 'lucide-react';

interface ContactProps {
  onViewFAQ: () => void;
}

export default function Contact({ onViewFAQ }: ContactProps) {
  return (
    <section className="py-24 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Contact & Support
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-brand-purple transition-all hover:-translate-y-1">
            <MessageCircle className="text-brand-yellow mb-4" size={32} />
            <h3 className="text-xl font-bold mb-2">Support & FAQ</h3>
            <button onClick={onViewFAQ} className="text-brand-yellow hover:text-yellow-200 transition-colors">
              Open FAQ
            </button>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-brand-purple transition-all hover:-translate-y-1">
            <Mail className="text-brand-yellow mb-4" size={32} />
            <h3 className="text-xl font-bold mb-2">Press Inquiries</h3>
            <a href="mailto:press@authenticai.ai" className="text-brand-yellow hover:text-yellow-200 transition-colors">
              press@authenticai.ai
            </a>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-brand-purple transition-all hover:-translate-y-1">
            <Handshake className="text-brand-yellow mb-4" size={32} />
            <h3 className="text-xl font-bold mb-2">Partnerships</h3>
            <a href="mailto:jura@authenticai.ai" className="text-brand-yellow hover:text-yellow-200 transition-colors">
              jura@authenticai.ai
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
