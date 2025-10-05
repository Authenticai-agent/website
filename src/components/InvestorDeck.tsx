import React from 'react';
import { ArrowLeft, Target, TrendingUp, Users, DollarSign, Zap, CheckCircle, X, AlertTriangle, Mail } from 'lucide-react';
import Logo from './Logo';
import juraImage from '../assets/images/jura.jpg';
import valentinaImage from '../assets/images/ValentinaKuncaitiene.jpg';
import bettinaImage from '../assets/images/Bettinabriz.png';

interface InvestorDeckProps {
  onBack: () => void;
}

export default function InvestorDeck({ onBack }: InvestorDeckProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-400 via-blue-400 to-cyan-500">
      {/* Navigation */}
      <nav className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-white hover:text-yellow-200 transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="font-semibold">Back to Website</span>
            </button>
            <Logo size={32} />
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 rounded-3xl p-12 mb-8 text-white shadow-2xl">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-16 h-16 bg-brand-yellow rounded-xl flex items-center justify-center"><svg width="48" height="48" viewBox="0 0 300 290" fill="none"><path d="M150 20 L250 80 L250 200 L150 260 L50 200 L50 80 Z" fill="#625772" /><ellipse cx="100" cy="120" rx="15" ry="20" fill="#FCD34D"/><ellipse cx="200" cy="120" rx="15" ry="20" fill="#FCD34D"/></svg></div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">AuthenticAI</h1>
          <p className="text-2xl md:text-3xl mb-6 text-blue-200">
            The First Platform That PREDICTS Air Quality Health Impacts Before They Affect You
          </p>
          <p className="text-xl text-slate-300">
            Environmental Intelligence as a Service (EIaaS)
          </p>
        </div>

        {/* Founder Quote */}
        <div className="bg-white rounded-3xl p-8 mb-8 shadow-lg border-l-4 border-brand-warning">
          <p className="text-lg text-slate-700 italic mb-4 leading-relaxed">
            "In 2023, I couldn't breathe. Cancer diagnosis. Despite 25+ years building environmental health systems, I was terrified: Where are contaminants moving? Is it safe to go outside? When will my breathing be at risk? If I, an expert felt helpless, imagine everyone else. That's when AuthenticAI became our mission: combine all the expertise and knowledge to predict and prevent asthma and allergy flare-ups before they happen."
          </p>
          <p className="text-right text-brand-purple font-semibold">— Jura, CEO & Founder</p>
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-r from-brand-purple to-purple-700 rounded-3xl p-8 mb-8 text-white shadow-lg">
          <p className="text-2xl font-semibold text-center leading-relaxed">
            "We're not building another air quality app. We're building the environmental health companion I wished I had during my darkest moment."
          </p>
        </div>

        {/* The Solution */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="flex items-center gap-2 mb-6">
              <Target className="text-brand-danger" size={32} />
              <h2 className="text-3xl font-bold text-brand-text">The Solution</h2>
            </div>
            <p className="text-lg text-slate-700 mb-6 leading-relaxed">
              We turn environmental chaos into actionable predictions, helping families avoid asthma attacks and allergy flare-ups with <span className="font-bold text-brand-purple">1-3 day advance warnings</span> and <span className="font-bold text-brand-purple">85% accuracy</span>.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl">
                <div className="text-4xl mb-2">🤖</div>
                <h3 className="font-bold text-brand-text mb-1">AI-Powered Prevention</h3>
                <p className="text-sm text-slate-600">85% accuracy with voice commands and push notifications</p>
              </div>

              <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl">
                <div className="text-4xl mb-2">📊</div>
                <h3 className="font-bold text-brand-text mb-1">35+ Parameters</h3>
                <p className="text-sm text-slate-600">Analyzing environmental data with personal health profiles</p>
              </div>

              <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
                <div className="text-4xl mb-2">🏠</div>
                <h3 className="font-bold text-brand-text mb-1">Smart Home Ready</h3>
                <p className="text-sm text-slate-600">Works with devices you already own</p>
              </div>

              <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl">
                <div className="text-4xl mb-2">⚡</div>
                <h3 className="font-bold text-brand-text mb-1">Real-Time Action</h3>
                <p className="text-sm text-slate-600">Automated home adjustments and emergency protocols</p>
              </div>
            </div>
          </div>

          {/* Market & Traction */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="text-brand-success" size={32} />
              <h2 className="text-3xl font-bold text-brand-text">Market & Traction</h2>
            </div>

            <div className="space-y-4 mb-6">
              <div className="p-4 bg-blue-50 rounded-xl">
                <h3 className="font-bold text-brand-text mb-2">Ideal Customer Profile:</h3>
                <p className="text-slate-700">~416,000 families with asthmatic children in mid-high income areas in the US</p>
              </div>

              <div className="p-4 bg-green-50 rounded-xl">
                <h3 className="font-bold text-brand-text mb-2">Status:</h3>
                <p className="text-slate-700">Operational with 10+ families testing</p>
              </div>

              <div className="p-4 bg-purple-50 rounded-xl">
                <h3 className="font-bold text-brand-text mb-2">Pricing:</h3>
                <p className="text-slate-700 font-semibold">$19.99/month subscription</p>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <h3 className="font-bold text-brand-text mb-3">Market Size:</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <span className="text-slate-700">TAM:</span>
                  <span className="font-bold text-brand-purple">$82B (Annual US respiratory health costs)</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <span className="text-slate-700">SAM:</span>
                  <span className="font-bold text-brand-purple">$1.2B (Tech-enabled respiratory management)</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <span className="text-slate-700">SOM:</span>
                  <span className="font-bold text-brand-purple">$60M (250K users target)</span>
                </div>
              </div>
              <p className="text-sm text-slate-600 mt-3">
                <span className="font-semibold">Network Effects:</span> More users = better predictions = higher retention
              </p>
            </div>
          </div>
        </div>

        {/* Competitive Advantage */}
        <div className="bg-white rounded-3xl p-8 mb-8 shadow-lg">
          <div className="flex items-center gap-2 mb-6">
            <Zap className="text-brand-warning" size={32} />
            <h2 className="text-3xl font-bold text-brand-text">Competitive Advantage</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-brand-blue text-white">
                  <th className="px-4 py-3 text-left rounded-tl-lg">Feature</th>
                  <th className="px-4 py-3 text-center">AuthenticAI</th>
                  <th className="px-4 py-3 text-center">Propeller Health</th>
                  <th className="px-4 py-3 text-center">AQI Apps</th>
                  <th className="px-4 py-3 text-center rounded-tr-lg">Air Purifiers</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-200">
                  <td className="px-4 py-3 font-semibold">Predictive (1-3 days)</td>
                  <td className="px-4 py-3 text-center"><CheckCircle className="text-brand-success mx-auto" size={24} /></td>
                  <td className="px-4 py-3 text-center"><X className="text-brand-danger mx-auto" size={24} /></td>
                  <td className="px-4 py-3 text-center"><X className="text-brand-danger mx-auto" size={24} /></td>
                  <td className="px-4 py-3 text-center"><X className="text-brand-danger mx-auto" size={24} /></td>
                </tr>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <td className="px-4 py-3 font-semibold">No Hardware Required</td>
                  <td className="px-4 py-3 text-center"><CheckCircle className="text-brand-success mx-auto" size={24} /></td>
                  <td className="px-4 py-3 text-center"><X className="text-brand-danger mx-auto" size={24} /></td>
                  <td className="px-4 py-3 text-center"><CheckCircle className="text-brand-success mx-auto" size={24} /></td>
                  <td className="px-4 py-3 text-center"><X className="text-brand-danger mx-auto" size={24} /></td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="px-4 py-3 font-semibold">Personal Health Integration</td>
                  <td className="px-4 py-3 text-center"><CheckCircle className="text-brand-success mx-auto" size={24} /></td>
                  <td className="px-4 py-3 text-center"><AlertTriangle className="text-brand-warning mx-auto" size={24} /></td>
                  <td className="px-4 py-3 text-center"><X className="text-brand-danger mx-auto" size={24} /></td>
                  <td className="px-4 py-3 text-center"><X className="text-brand-danger mx-auto" size={24} /></td>
                </tr>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <td className="px-4 py-3 font-semibold">Indoor + Outdoor</td>
                  <td className="px-4 py-3 text-center"><CheckCircle className="text-brand-success mx-auto" size={24} /></td>
                  <td className="px-4 py-3 text-center"><X className="text-brand-danger mx-auto" size={24} /></td>
                  <td className="px-4 py-3 text-center"><AlertTriangle className="text-brand-warning mx-auto" size={24} /></td>
                  <td className="px-4 py-3 text-center"><AlertTriangle className="text-brand-warning mx-auto" size={24} /></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold">Price</td>
                  <td className="px-4 py-3 text-center font-bold text-brand-success">$19.99/mo</td>
                  <td className="px-4 py-3 text-center text-slate-600">$150+ device</td>
                  <td className="px-4 py-3 text-center text-slate-600">Free/Ads</td>
                  <td className="px-4 py-3 text-center text-slate-600">$200-500+</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Mission-Driven Team */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="flex items-center gap-2 mb-6">
              <Users className="text-brand-purple" size={32} />
              <h2 className="text-3xl font-bold text-brand-text">Mission-Driven Team</h2>
            </div>

            <div className="space-y-6">
              <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl">
                <img src={juraImage} alt="Jura" className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" />
                <h3 className="text-xl font-bold text-brand-text mb-1">Jura</h3>
                <p className="text-brand-purple font-semibold mb-2">CEO & Founder</p>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  25+ years environmental health expertise. Published scientist. Personal survival mission fuels dedication.
                </p>
                <a
                  href="mailto:jura@authenticai.ai"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-brand-purple text-white rounded-full text-sm font-semibold hover:opacity-90 transition-all"
                >
                  <Mail size={16} />
                  Contact
                </a>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
                <img src={valentinaImage} alt="Valentina" className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" />
                <h3 className="text-xl font-bold text-brand-text mb-1">COO & Co-founder</h3>
                <p className="text-brand-success font-semibold mb-2">Scaling Expert</p>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  2 successful exits in Europe. Scaled from $70k to $22M revenue. 5 to 400 people.
                </p>
                <a
                  href="mailto:jura@authenticai.ai"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-brand-success text-white rounded-full text-sm font-semibold hover:opacity-90 transition-all"
                >
                  <Mail size={16} />
                  Contact
                </a>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl">
                <img src={bettinaImage} alt="Board Advisor" className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" />
                <h3 className="text-xl font-bold text-brand-text mb-1">Board Advisor</h3>
                <p className="text-brand-warning font-semibold mb-2">Ex-GoPro</p>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Consumer hardware scaling expert. Retail distribution specialist.
                </p>
                <a
                  href="mailto:jura@authenticai.ai"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-brand-warning text-white rounded-full text-sm font-semibold hover:opacity-90 transition-all"
                >
                  <Mail size={16} />
                  Contact
                </a>
              </div>
            </div>
          </div>

          {/* Growth Strategy */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="text-brand-blue" size={32} />
              <h2 className="text-3xl font-bold text-brand-text">Growth Strategy</h2>
            </div>

            <div className="space-y-4 mb-6">
              <div className="p-4 bg-blue-50 rounded-xl border-l-4 border-brand-blue">
                <h3 className="font-bold text-brand-text mb-2">Year 1: 1K families → $20K MRR</h3>
              </div>
              <div className="p-4 bg-purple-50 rounded-xl border-l-4 border-brand-purple">
                <h3 className="font-bold text-brand-text mb-2">Year 2: 5K families → $100K MRR</h3>
              </div>
              <div className="p-4 bg-green-50 rounded-xl border-l-4 border-brand-success">
                <h3 className="font-bold text-brand-text mb-2">Years 3-5: 250K users → $5M MRR</h3>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <h3 className="font-bold text-brand-text mb-3">Expansion Path:</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-brand-success flex-shrink-0 mt-1" size={20} />
                  <span className="text-slate-700">B2C families (immediate focus)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-brand-success flex-shrink-0 mt-1" size={20} />
                  <span className="text-slate-700">Enterprise employee benefits</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-brand-success flex-shrink-0 mt-1" size={20} />
                  <span className="text-slate-700">Insurance partnerships</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-brand-success flex-shrink-0 mt-1" size={20} />
                  <span className="text-slate-700">Healthcare systems integration</span>
                </li>
              </ul>

              <div className="mt-6 p-4 bg-gradient-to-r from-brand-purple to-purple-600 rounded-xl text-white">
                <p className="font-bold text-lg mb-1">Exit Strategy:</p>
                <p className="text-blue-100">$500M-1B+ valuation in 5 years</p>
              </div>
            </div>
          </div>
        </div>

        {/* Investment Opportunity */}
        <div className="bg-gradient-to-br from-brand-success to-emerald-600 rounded-3xl p-12 text-white shadow-2xl">
          <div className="flex items-center gap-2 mb-6">
            <DollarSign className="text-white" size={48} />
            <h2 className="text-4xl font-bold">Investment Opportunity</h2>
          </div>
          <p className="text-2xl mb-8 leading-relaxed">
            Your investment can save lives and build a billion-dollar company
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold mb-2">$750K</div>
              <p className="text-lg">Pre-Seed Round</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold mb-2">$3.5M</div>
              <p className="text-lg">Pre-Money Valuation</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold mb-2">33-51x</div>
              <p className="text-lg">Projected MOIC (5-7 years)</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
            <h3 className="text-2xl font-bold mb-4">Use of Funds:</h3>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">40%</div>
                <p className="text-sm">Product Development</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">30%</div>
                <p className="text-sm">Go-to-Market</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">20%</div>
                <p className="text-sm">AI Infrastructure</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">10%</div>
                <p className="text-sm">Partnerships & Legal</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-white text-lg">Contact: jura@authenticai.ai</p>
        </div>
      </div>
    </div>
  );
}
