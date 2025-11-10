import React from 'react';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "What is AuthenticAI and how does it work?",
    answer: "AuthenticAI is a Connected Wellness Ecosystem that bridges therapy practices, wellness apps, and retreat management. We provide AI-powered automation for healthcare professionals, personalized wellness intelligence for clients, and seamless retreat experiences - all working together to heal the whole person."
  },
  {
    question: "How does the therapy practice automation work?",
    answer: "Our therapy automation handles HIPAA-compliant intake forms, intelligent scheduling, automated documentation, AI-powered SOAP notes, client retention workflows, and insurance verification. Practices save 228+ hours weekly while improving client care and outcomes."
  },
  {
    question: "Is the therapy automation HIPAA-compliant?",
    answer: "Yes, absolutely. All therapy practice automation features are fully HIPAA-compliant with end-to-end encryption, secure data storage, audit trails, and role-based access controls. We prioritize patient privacy and security in every aspect of our system."
  },
  {
    question: "What types of therapy practices can use AuthenticAI?",
    answer: "AuthenticAI works with mental health therapists, physical therapists, occupational therapists, speech therapists, wellness coaches, and other healthcare providers. Our system adapts to different specialties while maintaining compliance and efficiency."
  },
  {
    question: "How does the wellness app connect to therapy sessions?",
    answer: "The wellness app serves as the vital bridge between therapy sessions. Clients receive personalized environmental insights, mood tracking, mindful guidance, and progress monitoring that complement their therapeutic goals. Therapists can track client engagement and adjust treatment plans accordingly."
  },
  {
    question: "What retreat management features do you offer?",
    answer: "Our retreat system handles end-to-end automation including booking management, guest communication, pre-retreat preparation, on-site coordination, post-retreat follow-ups, and integration with therapy progress. Retreat organizers see 4.8x ROI through streamlined operations."
  },
  {
    question: "How do retreats integrate with therapy and the wellness app?",
    answer: "Retreats become part of the continuous care journey. Guests prepare using the wellness app, therapists track progress before and after retreats, and post-retreat follow-ups ensure lasting benefits. This creates a seamless wellness experience across all touchpoints."
  },
  {
    question: "Can clients use the wellness app without being in therapy?",
    answer: "Yes! The wellness app is available for anyone seeking personalized environmental insights, mood tracking, and wellness guidance. While it integrates beautifully with therapy, it also stands alone as a comprehensive wellness intelligence tool."
  },
  {
    question: "How do you ensure data privacy across all three pillars?",
    answer: "We maintain 100% HIPAA-compliant security across therapy practices, wellness app data, and retreat information. All data is encrypted, access-controlled, and never shared with third parties without explicit consent."
  },
  {
    question: "How long does it take to implement therapy automation?",
    answer: "Implementation typically takes 2-4 weeks depending on practice size and complexity. We provide dedicated onboarding, data migration assistance, staff training, and ongoing support to ensure smooth transition with minimal disruption to client care."
  },
  {
    question: "What are the pricing options for therapy practices?",
    answer: "We offer flexible pricing based on practice size and needs. Plans include solo practitioner, small group (2-10 providers), and enterprise solutions. Contact us for a custom quote based on your specific requirements and volume."
  },
  {
    question: "How do retreat organizers get started?",
    answer: "Retreat organizers can start with our onboarding program that includes setup assistance, staff training, and integration with existing booking systems. Most retreats are fully operational within 1-2 weeks with our streamlined implementation process."
  },
  {
    question: "Can existing clients import their data into AuthenticAI?",
    answer: "Yes, we support data import from most major EHR systems, scheduling platforms, and wellness apps. Our team assists with secure data migration to ensure continuity of care and preserve historical information."
  },
  {
    question: "Do I need to create an account?",
    answer: "Yes, creating an account allows us to personalize your health insights, track your environmental exposure over time, and provide predictive warnings tailored to your specific respiratory sensitivities."
  },
  {
    question: "What information does the Daily Briefing include?",
    answer: "Your Daily Briefing includes: current air quality conditions, personalized health risk assessment, 1-3 day predictions, specific pollutant breakdowns, recommended actions, and insights about how environmental factors may affect your breathing today."
  },
  {
    question: "How often is the data updated?",
    answer: "Air quality data is updated in real-time from multiple environmental monitoring networks. Your personalized health predictions are recalculated continuously as new data becomes available, ensuring you always have the most current information."
  },
  {
    question: "Can I use the app in different locations?",
    answer: "Yes! The app automatically adapts to your location. Whether you're at home, traveling, or checking conditions for a destination you plan to visit, you'll receive accurate, location-specific air quality and health insights."
  },
  {
    question: "What are pollutant interactions?",
    answer: "Pollutant interactions occur when multiple air contaminants combine to create greater health impacts than each would individually. Our AI analyzes these complex interactions - like how high humidity amplifies the effects of PM2.5, or how ozone and pollen together increase respiratory stress."
  },
  {
    question: "Is this medical advice?",
    answer: "No. Authenticai provides environmental health information and predictions to help you make informed decisions. This is not medical advice and should not replace consultation with healthcare professionals. Always follow your doctor's treatment plan and seek medical attention for symptoms."
  },
  {
    question: "Can I use this app if I have asthma or allergies?",
    answer: "Absolutely! Authenticai was specifically designed for people with respiratory sensitivities like asthma, allergies, and COPD. Our predictive system helps you anticipate and prevent flare-ups by warning you about risky environmental conditions before they affect you."
  },
  {
    question: "What should I do if I have symptoms?",
    answer: "If you're experiencing respiratory symptoms, follow your doctor's prescribed action plan and seek medical attention if symptoms are severe. Authenticai can help you understand what environmental factors may have triggered symptoms, but always prioritize professional medical care."
  },
  {
    question: "How accurate are the health effect descriptions?",
    answer: "Our health effect descriptions are based on peer-reviewed scientific research and environmental health guidelines from organizations like the EPA and WHO. We continuously update our models with the latest research to ensure accuracy. However, individual responses to air quality vary."
  },
  {
    question: "Can I rely on this for medication decisions?",
    answer: "No. Never adjust medications or treatment plans based solely on app information. Authenticai is designed to complement - not replace - your healthcare provider's guidance. Always consult your doctor before making any changes to your medical treatment."
  },
  {
    question: "What data do you collect?",
    answer: "We collect: your location (to provide local air quality data), health profile information you choose to share (like respiratory conditions), and your interaction with the app. We also analyze publicly available environmental data from monitoring networks. All data collection is transparent and under your control."
  },
  {
    question: "Is my health information private?",
    answer: "Yes. We take privacy seriously and comply with HIPAA standards. Your personal health information is encrypted, never sold to third parties, and only used to generate your personalized environmental health insights. You control what information you share."
  },
  {
    question: "How do you use my location?",
    answer: "Your location is used exclusively to retrieve relevant air quality data for your area and provide accurate, localized health predictions. We don't track your movements or share location data with third parties. You can update or remove location access at any time."
  },
  {
    question: "Why does the briefing say 'VERY UNHEALTHY' when PM2.5 is excellent?",
    answer: "Our system looks beyond single pollutants. Even when PM2.5 is low, combinations of other factors - like high ozone, pollen, humidity, and temperature extremes - can create significant respiratory stress. We assess your total environmental exposure, not just one metric."
  },
  {
    question: "What do the risk scores mean?",
    answer: "Risk scores represent your personalized likelihood of experiencing respiratory symptoms based on current and predicted environmental conditions combined with your health profile. LOW (0-3): minimal risk. MODERATE (4-6): some sensitivity. HIGH (7-8): increased symptoms likely. VERY HIGH (9-10): significant risk, take precautions."
  },
  {
    question: "Why do I see different times (local vs UTC)?",
    answer: "We display times in your local timezone for easy understanding. However, some technical data may show UTC (Coordinated Universal Time) for accuracy across time zones. Rest assured, all predictions and briefings are calculated for your local time."
  },
  {
    question: "What if the app shows 'temporary data issues'?",
    answer: "Occasionally, environmental monitoring stations may experience brief outages or data delays. When this happens, we'll notify you and continue providing predictions based on the most recent available data. These issues are typically resolved within hours as monitoring networks update."
  }
];

interface FAQProps {
  onClose: () => void;
}

export default function FAQ({ onClose }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50 py-24">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <button
            onClick={onClose}
            className="mb-6 text-brand-purple hover:text-brand-blue transition-colors font-semibold"
          >
            ← Back to Home
          </button>
          <h1 className="text-5xl md:text-6xl font-bold text-brand-text mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-slate-600">
            Everything you need to know about Authenticai
          </p>
        </div>

        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden"
            >
              <button
                onClick={() => toggleQuestion(index)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <span className="text-left font-semibold text-slate-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
                  <p className="text-slate-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200">
            <h3 className="text-2xl font-bold text-brand-text mb-4">
              Still have questions?
            </h3>
            <p className="text-slate-600 mb-6">
              We're here to help. Reach out to our team anytime.
            </p>
            <a
              href="mailto:jura@authenticai.ai"
              className="inline-block px-8 py-4 bg-brand-purple text-white rounded-full text-lg font-semibold hover:opacity-90 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
