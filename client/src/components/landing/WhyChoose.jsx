import { Globe, Lock, Scale, Sparkles } from 'lucide-react';
import FeatureCard from '../FeatureCard';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';

const PILLARS = [
  {
    icon: Lock,
    badge: 'Zero Audio Storage',
    title: 'Privacy First',
    description:
      'Audio is never stored after processing, and all generated transcripts and documents remain encrypted.',
  },
  {
    icon: Scale,
    badge: 'Cited Sources',
    title: 'Accurate & Reliable',
    description:
      'Answers are grounded in real laws, statutory sections, and court judgments with transparent source references.',
  },
  {
    icon: Sparkles,
    badge: 'Smart Automation',
    title: 'AI-Powered',
    description:
      'Modern retrieval, transcription, and drafting models cut hours of manual legal paperwork down to minutes.',
  },
  {
    icon: Globe,
    badge: '4 Regional Languages',
    title: 'Multilingual',
    description:
      'Supports English, Malayalam, Hindi, and Tamil so language is never a barrier to understanding justice.',
  },
];

/**
 * Why Choose LexAI highlight grid with gently floating icons and hover glow.
 */
export default function WhyChoose() {
  return (
    <section className="relative py-20 sm:py-24 bg-navy-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            badge="Built on Trust"
            title="Why Choose LexAI"
            subtitle="Engineered from the ground up for confidentiality, verifiable legal grounding, and inclusive access."
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <FeatureCard
                icon={item.icon}
                badge={item.badge}
                title={item.title}
                description={item.description}
                floatIcon
              />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Soft gold gradient section divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent"
      />
    </section>
  );
}
