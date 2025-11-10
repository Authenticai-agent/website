import { Building2, Smartphone, Mountain, Network } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: Building2,
      title: 'Therapy Practice Automation',
      description: 'HIPAA-compliant automation for intake, scheduling, documentation, and client retention. Reduce admin work by 228 hours per week while staying fully compliant.'
    },
    {
      icon: Smartphone,
      title: 'Wellness App',
      description: 'Daily wellness intelligence combining air quality, mood tracking, and mindful guidance. Keep clients engaged between sessions with personalized environmental insights.'
    },
    {
      icon: Mountain,
      title: 'Retreat Management',
      description: 'End-to-end automation for wellness retreats and therapy intensives — from booking to post-retreat follow-ups, creating seamless guest experiences.'
    }
  ];

  return (
    <section id="how" className="py-24 bg-gradient-to-br from-white via-emerald-50 to-blue-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Network className="text-blue-600" size={32} />
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            The Connected Wellness Ecosystem
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            AuthenticAI creates a continuous circle of care — where every interaction, from first contact to long-term wellness, is connected, measurable, and meaningful.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border border-slate-200"
              >
                <div className="absolute -top-6 left-8 w-12 h-12 bg-gradient-to-br from-brand-purple to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  {index + 1}
                </div>
                <div className="mt-4 mb-4">
                  <Icon className="text-brand-purple" size={40} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue">
            Connect every journey. Amplify every outcome.
          </p>
        </div>
      </div>
    </section>
  );
}
