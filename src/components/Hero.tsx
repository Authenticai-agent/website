import { Wind } from 'lucide-react';
import Logo from './Logo';

interface HeroProps {
  scrolled: boolean;
  onEnterApp: () => void;
}

export default function Hero({ scrolled, onEnterApp }: HeroProps) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-brand-bg via-purple-50 to-yellow-50">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Logo size={40} className="" />
          <div className="hidden md:flex items-center gap-8">
            <a href="#how" className="text-slate-700 hover:text-brand-purple transition-colors font-medium">How It Works</a>
            <a href="#features" className="text-slate-700 hover:text-brand-purple transition-colors font-medium">Features</a>
            <a href="#about" className="text-slate-700 hover:text-brand-purple transition-colors font-medium">About Us</a>
            <a href="#story" className="text-slate-700 hover:text-brand-purple transition-colors font-medium">Our Story</a>
            <button onClick={onEnterApp} className="px-6 py-2.5 bg-brand-purple text-white rounded-full hover:opacity-90 transition-all hover:shadow-lg transform hover:scale-105">
              See the App
            </button>
          </div>
        </nav>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 text-center">
        <div className="animate-fade-in-up">
          <div className="inline-block mb-6 px-4 py-2 bg-yellow-100 text-brand-text rounded-full text-sm font-semibold">
            🌿 The Connected Wellness Ecosystem
          </div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-brand-text mb-6 leading-tight">
            Automate Care.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue">
              Amplify Wellness.
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            <span className="font-bold text-brand-purple">Connecting Mind, Body & Soul.</span> AuthenticAI bridges therapy automation, wellness intelligence, and transformative retreats into one seamless ecosystem — healing the whole person from first contact to complete wellness.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={onEnterApp} className="group px-8 py-4 bg-brand-purple text-white rounded-full text-lg font-semibold hover:opacity-90 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2">
              See the App
              <Wind className="group-hover:rotate-12 transition-transform" size={20} />
            </button>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              value: '$332K', 
              label: 'Practice Annual Savings', 
              subtext: 'Per medium-sized therapy practice',
              detail: 'Through workflow automation'
            },
            { 
              value: '89%', 
              label: 'Daily App Engagement', 
              subtext: 'Users check wellness insights daily',
              detail: 'Connecting therapy to everyday life'
            },
            { 
              value: '4.8x', 
              label: 'Retreat ROI Multiplier', 
              subtext: 'Higher guest satisfaction & repeat bookings',
              detail: 'Through seamless pre/post-retreat care'
            }
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border border-slate-200"
            >
              <div className="text-4xl font-bold text-brand-purple mb-2">{stat.value}</div>
              <div className="text-lg font-semibold text-brand-text mb-1">{stat.label}</div>
              <div className="text-sm text-slate-600 mb-2">{stat.subtext}</div>
              <div className="text-xs text-brand-purple font-medium">{stat.detail}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-slate-400 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-slate-400 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
