import { Building2, Smartphone, Mountain, Heart } from 'lucide-react';

export default function ForEveryBreath() {
  return (
    <section className="py-24 bg-gradient-to-br from-blue-600 via-emerald-600 to-teal-600 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Heart className="text-white" size={36} fill="white" />
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Connected Wellness Ecosystem
          </h2>
          <p className="text-xl text-blue-50 max-w-3xl mx-auto leading-relaxed">
            From therapy practices to personal wellness to immersive retreats — AuthenticAI connects every journey into a seamless, automated flow of care.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            { icon: Building2, label: 'Therapy Practices', description: 'HIPAA-compliant automation for intake, scheduling, and documentation' },
            { icon: Smartphone, label: 'Wellness App', description: 'Daily environmental intelligence and mindful guidance' },
            { icon: Mountain, label: 'Retreats', description: 'End-to-end automation for immersive wellness experiences' },
            { icon: Heart, label: 'Connected Care', description: 'Seamless integration across all wellness touchpoints' }
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/20 transition-all hover:-translate-y-1 border border-white/20"
              >
                <Icon className="mx-auto mb-3" size={40} />
                <div className="text-lg font-semibold mb-2">{item.label}</div>
                <div className="text-sm text-blue-100 leading-relaxed">{item.description}</div>
              </div>
            );
          })}
        </div>

        <div className="text-center space-y-4">
          <p className="text-2xl font-semibold">
            For therapy practices, wellness seekers, retreat organizers, and care providers
          </p>
          <p className="text-xl text-blue-50">
            Because connected care is not a luxury — it's the future.
          </p>
          <p className="text-3xl font-bold mt-8">
            Every journey connects. AuthenticAI makes each one meaningful.
          </p>
        </div>
      </div>
    </section>
  );
}
