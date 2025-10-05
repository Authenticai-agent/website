import React from 'react';
import { Activity, FileText, Battery, Flame, Shield, Users, Calendar, Sparkles, Trophy, Home, Brain, Bell, LineChart, Zap, MessageSquare } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Activity,
      title: 'Daily Breathing Risk Score',
      description: 'A personalized index combining air quality, allergens, and weather sensitivity.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: FileText,
      title: 'AI Health Briefings',
      description: 'Medical-grade daily summaries with prevention and wellness tips tailored to your profile.',
      color: 'from-brand-purple to-teal-500'
    },
    {
      icon: Battery,
      title: 'Lung Energy Meter',
      description: 'Track progress, streaks, and milestones as you build healthier habits.',
      color: 'from-amber-500 to-orange-500'
    },
    {
      icon: Flame,
      title: 'Pollen & Fire Tracker',
      description: 'Instant alerts for allergy and wildfire-related risks in your area.',
      color: 'from-red-500 to-rose-500'
    },
    {
      icon: Shield,
      title: 'Privacy Dashboard',
      description: 'Full transparency. No ads, no data selling, ever.',
      color: 'from-slate-500 to-slate-600'
    },
    {
      icon: Users,
      title: 'Community Sensors',
      description: 'Join neighborhood-based monitoring networks to map clean-air zones together.',
      color: 'from-violet-500 to-purple-500',
      badge: 'Coming Soon'
    },
    {
      icon: Calendar,
      title: 'Predictive Intelligence',
      description: 'Advanced AI algorithms analyze 35+ environmental parameters to predict air quality health impacts before they affect you.',
      color: 'from-brand-purple to-purple-600',
      badge: 'Coming Soon'
    },
    {
      icon: Sparkles,
      title: 'Personalized Action Plans',
      description: 'Receive instant guidance on how to protect yourself when exposed to contaminants - from outdoor activities to indoor air management.',
      color: 'from-brand-blue to-cyan-600'
    },
    {
      icon: Activity,
      title: 'Intelligent Health Tracking',
      description: 'Our AI agent learns from your historical data to predict and prevent your next respiratory flare-up or poor air quality episode.',
      color: 'from-brand-success to-teal-600',
      badge: 'Coming Soon'
    },
    {
      icon: Trophy,
      title: 'Progress Journey',
      description: 'Track your environmental health wins, build streaks, and unlock milestones as you master your air quality management.',
      color: 'from-brand-warning to-orange-600',
      badge: 'Coming Soon'
    },
    {
      icon: Home,
      title: 'Smart Home Integration',
      description: 'Seamlessly connect with your existing smart devices for automated air purification, alerts, and emergency response protocols.',
      color: 'from-pink-600 to-rose-600',
      badge: 'Coming Soon'
    },
    {
      icon: Brain,
      title: 'AI Health Assistant',
      description: 'Get instant answers to your air quality questions, personalized health recommendations, and emergency guidance from our AI-powered assistant.',
      color: 'from-indigo-600 to-purple-600',
      badge: 'Coming Soon'
    },
    {
      icon: Bell,
      title: 'Smart Alerts & Notifications',
      description: 'Receive timely alerts about air quality changes, health risks, and optimal times for outdoor activities based on your personal health profile.',
      color: 'from-red-600 to-pink-600',
      badge: 'Coming Soon'
    },
    {
      icon: LineChart,
      title: 'Advanced Analytics Dashboard',
      description: 'Visualize trends, correlate symptoms with environmental factors, and understand your long-term respiratory health patterns.',
      color: 'from-cyan-600 to-blue-600',
      badge: 'Coming Soon'
    },
    {
      icon: Shield,
      title: 'Emergency Response System',
      description: 'Automatic detection of severe air quality events with instant emergency action plans and healthcare provider notifications.',
      color: 'from-orange-600 to-red-600',
      badge: 'Coming Soon'
    },
    {
      icon: Zap,
      title: 'Habit Building Coach',
      description: 'Develop healthy environmental habits with personalized challenges, reminders, and motivation to improve your respiratory wellness.',
      color: 'from-yellow-600 to-orange-600',
      badge: 'Coming Soon'
    },
    {
      icon: MessageSquare,
      title: 'Community Support Network',
      description: 'Join a community of people managing respiratory health, share experiences, and learn from others in similar environmental conditions.',
      color: 'from-teal-600 to-green-600',
      badge: 'Coming Soon'
    }
  ];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            Your Daily Environmental Coach
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            See the world's first AI respiratory companion built for real-world living.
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
                {feature.badge && (
                  <div className="absolute top-4 right-4 px-3 py-1 bg-emerald-100 text-brand-purple text-xs font-semibold rounded-full">
                    {feature.badge}
                  </div>
                )}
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
