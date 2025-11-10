import { Calendar, FileText, Shield, Users, Smartphone, Wind, Heart, TrendingUp, Mountain, Mail, CheckCircle, BarChart3, Clock, Repeat } from 'lucide-react';

export default function Features() {
  const features = [
    // Therapy Practice Automation
    {
      icon: Calendar,
      title: 'Intake & Onboarding',
      description: 'Digital forms, insurance verification, and automated appointment scheduling with zero manual effort.',
      color: 'from-blue-500 to-cyan-500',
      category: 'Therapy'
    },
    {
      icon: Clock,
      title: '24/7 After-Hours Handling',
      description: 'Voice and text automation for inquiries, rescheduling, and smart routing to on-call therapists.',
      color: 'from-brand-purple to-teal-500',
      category: 'Therapy'
    },
    {
      icon: FileText,
      title: 'AI Documentation',
      description: 'Automated transcription and SOAP note summaries synced with EHR systems.',
      color: 'from-amber-500 to-orange-500',
      category: 'Therapy'
    },
    {
      icon: Repeat,
      title: 'Retention & Reactivation',
      description: 'Automated no-show follow-ups and rebooking flows that boost client retention and engagement.',
      color: 'from-emerald-500 to-teal-500',
      category: 'Therapy'
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Real-time insights on show rates, cancellations, and saved admin hours.',
      color: 'from-violet-500 to-purple-500',
      category: 'Therapy'
    },
    {
      icon: Shield,
      title: 'HIPAA Compliance',
      description: 'Fully compliant infrastructure with BAA-signed partners and encrypted storage.',
      color: 'from-slate-500 to-slate-600',
      category: 'Therapy'
    },
    // Wellness App
    {
      icon: Wind,
      title: 'Personal Wellness Index',
      description: 'Daily score combining air quality, humidity, and environmental stressors.',
      color: 'from-brand-blue to-cyan-600',
      category: 'Wellness App'
    },
    {
      icon: Heart,
      title: 'Mindful Check-Ins',
      description: 'Reflection and breathing exercises personalized to current environmental conditions.',
      color: 'from-pink-500 to-rose-500',
      category: 'Wellness App'
    },
    {
      icon: Smartphone,
      title: 'Daily Wellness Briefing',
      description: 'Summary of air quality, mood trends, and personalized recommendations.',
      color: 'from-indigo-500 to-purple-500',
      category: 'Wellness App'
    },
    {
      icon: TrendingUp,
      title: '100-Day Program',
      description: 'Breathing and movement program for allergies, asthma, and stress management.',
      color: 'from-orange-500 to-red-500',
      category: 'Wellness App'
    },
    {
      icon: Users,
      title: 'Practice Integration',
      description: 'Non-PHI data syncs with clinic dashboards for personalized care recommendations.',
      color: 'from-teal-500 to-green-500',
      category: 'Wellness App'
    },
    // Retreat Management
    {
      icon: Mountain,
      title: 'Booking & Payments',
      description: 'Integrated with Stripe and booking platforms for seamless transactions.',
      color: 'from-blue-600 to-indigo-600',
      category: 'Retreats'
    },
    {
      icon: Users,
      title: 'Guest Personalization',
      description: 'Dietary needs, wellness goals, and room assignments automated.',
      color: 'from-purple-600 to-pink-600',
      category: 'Retreats'
    },
    {
      icon: Mail,
      title: 'Pre-Retreat Communication',
      description: 'Automated emails/SMS with itineraries, travel details, and preparation guides.',
      color: 'from-cyan-600 to-teal-600',
      category: 'Retreats'
    },
    {
      icon: CheckCircle,
      title: 'During Retreat',
      description: 'QR-based check-in, scheduling, and staff notifications for smooth operations.',
      color: 'from-green-600 to-emerald-600',
      category: 'Retreats'
    },
    {
      icon: TrendingUp,
      title: 'Post-Retreat Follow-Up',
      description: 'Feedback forms and optional app connections for ongoing wellness support.',
      color: 'from-amber-600 to-orange-600',
      category: 'Retreats'
    }
  ];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            Complete Wellness Automation
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            From therapy practices to personal wellness to immersive retreats — all connected in one ecosystem.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border border-slate-200 overflow-hidden"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
