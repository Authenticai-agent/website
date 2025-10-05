import React from 'react';
import { Calendar, Sparkles, Activity, Trophy, Home, Lock, Brain, Bell, LineChart, Shield, Zap, MessageSquare } from 'lucide-react';

export default function EnvironmentalCoach() {
  const features = [
    {
      icon: Calendar,
      title: "Predictive Intelligence",
      subtitle: "1-3 Day Forecasting",
      description: "Advanced AI algorithms analyze 35+ environmental parameters to predict air quality health impacts before they affect you.",
      status: "coming-soon",
      gradient: "from-brand-purple to-purple-600",
      iconColor: "text-purple-200"
    },
    {
      icon: Sparkles,
      title: "Personalized Action Plans",
      subtitle: "Real-Time Coaching",
      description: "Receive instant guidance on how to protect yourself when exposed to contaminants - from outdoor activities to indoor air management.",
      status: "available",
      gradient: "from-brand-blue to-cyan-600",
      iconColor: "text-blue-200"
    },
    {
      icon: Activity,
      title: "Intelligent Health Tracking",
      subtitle: "Predictive Analytics",
      description: "Our AI agent learns from your historical data to predict and prevent your next respiratory flare-up or poor air quality episode.",
      status: "coming-soon",
      gradient: "from-brand-success to-teal-600",
      iconColor: "text-emerald-200"
    },
    {
      icon: Trophy,
      title: "Progress Journey",
      subtitle: "Gamified Achievements",
      description: "Track your environmental health wins, build streaks, and unlock milestones as you master your air quality management.",
      status: "coming-soon",
      gradient: "from-brand-warning to-orange-600",
      iconColor: "text-yellow-200"
    },
    {
      icon: Home,
      title: "Smart Home Integration",
      subtitle: "Automated Protection",
      description: "Seamlessly connect with your existing smart devices for automated air purification, alerts, and emergency response protocols.",
      status: "coming-soon",
      gradient: "from-pink-600 to-rose-600",
      iconColor: "text-pink-200"
    },
    {
      icon: Brain,
      title: "AI Health Assistant",
      subtitle: "24/7 Intelligent Support",
      description: "Get instant answers to your air quality questions, personalized health recommendations, and emergency guidance from our AI-powered assistant.",
      status: "coming-soon",
      gradient: "from-indigo-600 to-purple-600",
      iconColor: "text-indigo-200"
    },
    {
      icon: Bell,
      title: "Smart Alerts & Notifications",
      subtitle: "Proactive Protection",
      description: "Receive timely alerts about air quality changes, health risks, and optimal times for outdoor activities based on your personal health profile.",
      status: "coming-soon",
      gradient: "from-red-600 to-pink-600",
      iconColor: "text-red-200"
    },
    {
      icon: LineChart,
      title: "Advanced Analytics Dashboard",
      subtitle: "Deep Insights",
      description: "Visualize trends, correlate symptoms with environmental factors, and understand your long-term respiratory health patterns.",
      status: "coming-soon",
      gradient: "from-cyan-600 to-blue-600",
      iconColor: "text-cyan-200"
    },
    {
      icon: Shield,
      title: "Emergency Response System",
      subtitle: "Rapid Action Protocol",
      description: "Automatic detection of severe air quality events with instant emergency action plans and healthcare provider notifications.",
      status: "coming-soon",
      gradient: "from-orange-600 to-red-600",
      iconColor: "text-orange-200"
    },
    {
      icon: Zap,
      title: "Habit Building Coach",
      subtitle: "Behavioral Change",
      description: "Develop healthy environmental habits with personalized challenges, reminders, and motivation to improve your respiratory wellness.",
      status: "coming-soon",
      gradient: "from-yellow-600 to-orange-600",
      iconColor: "text-yellow-200"
    },
    {
      icon: MessageSquare,
      title: "Community Support Network",
      subtitle: "Connect & Share",
      description: "Join a community of people managing respiratory health, share experiences, and learn from others in similar environmental conditions.",
      status: "coming-soon",
      gradient: "from-teal-600 to-green-600",
      iconColor: "text-teal-200"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-brand-purple to-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-brand-yellow/20 backdrop-blur-sm rounded-full">
            <Sparkles className="text-brand-yellow" size={24} />
            <span className="text-brand-yellow font-semibold">Premium Features</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Your Daily Environmental Coach
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            An intelligent companion that learns, predicts, and guides you toward healthier breathing - every single day.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]"
              >
                {feature.status === 'coming-soon' && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-brand-yellow/20 backdrop-blur-sm rounded-full border border-brand-yellow/30">
                    <span className="text-xs font-semibold text-brand-yellow">Coming Soon</span>
                  </div>
                )}

                <div className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <Icon className={feature.iconColor} size={28} />
                </div>

                <h3 className="text-xl font-bold text-white mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-brand-yellow font-semibold mb-2.5 text-base">
                  {feature.subtitle}
                </p>
                <p className="text-slate-300 leading-relaxed text-sm">
                  {feature.description}
                </p>

                {/* Decorative gradient line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl`}></div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <div className="inline-block bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8">
            <p className="text-white text-xl mb-4">
              <span className="font-bold text-brand-yellow">Early Access:</span> Join now to unlock premium features as they launch
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-brand-purple to-brand-yellow text-white rounded-full text-lg font-semibold hover:shadow-2xl transition-all transform hover:scale-105">
              Get Notified
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
