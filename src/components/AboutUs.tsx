import { Users } from 'lucide-react';
import juraImage from '../assets/images/jura.jpg';
import valentinaImage from '../assets/images/ValentinaKuncaitiene.jpg';
import bettinaImage from '../assets/images/Bettinabriz.png';

export default function AboutUs() {
  const teamMembers = [
    {
      name: 'Jura Virkutyte',
      title: 'Chief Executive Officer',
      description: '25+ years of experience, AI automation and growth officer, environmental health, scientist and professor',
      imageSrc: juraImage,
    },
    {
      name: 'Valentina Kuncaitiene',
      title: 'Chief Operating Officer',
      description: '2 exits in Europe, grew company from 5 to 400, revenue from $70k to $22M',
      imageSrc: valentinaImage,
    },
    {
      name: 'Bettina Briz',
      title: 'Board Advisor',
      description: 'ex-GoPro, semiconductor veteran, hardware scale-up expert',
      imageSrc: bettinaImage,
    },
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Users className="text-brand-purple" size={36} />
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-brand-text mb-6">
            About Us
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We're building the Intelligence Layer for Human and Environmental Wellness — connecting therapy, retreats, and personal wellness into one seamless ecosystem.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="aspect-square bg-gradient-to-br from-brand-purple to-brand-blue relative overflow-hidden">
                <img
                  src={member.imageSrc}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-brand-text mb-2">
                  {member.name}
                </h3>
                <p className="text-brand-purple font-semibold mb-3">
                  {member.title}
                </p>
                <p className="text-slate-600 leading-relaxed">
                  {member.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold text-brand-text mb-4">
              Our Mission
            </h3>
            <p className="text-lg text-slate-700 leading-relaxed">
              AuthenticAI creates a continuous circle of care where every interaction — from therapy practices to wellness apps to immersive retreats — is connected, measurable, and meaningful. We believe wellness should be automated, personalized, and accessible.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
