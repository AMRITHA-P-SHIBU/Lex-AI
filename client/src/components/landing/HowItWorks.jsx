import { Cpu, FileCheck2, UploadCloud, UserPlus } from 'lucide-react';
import useInView from '../../hooks/useInView';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';

const STEPS = [
  {
    number: '01',
    icon: UserPlus,
    title: 'Create your account and choose your role',
    description:
      'Register as a verified Lawyer or a Citizen and pick your preferred working language.',
  },
  {
    number: '02',
    icon: UploadCloud,
    title: 'Upload or record your consultation/documents',
    description:
      'Start a live consultation recording, upload scanned PDFs, or describe your legal question.',
  },
  {
    number: '03',
    icon: Cpu,
    title: 'AI processes and summarizes',
    description:
      'LexAI transcribes with speaker labels, extracts OCR text, retrieves legal citations, and drafts outputs.',
  },
  {
    number: '04',
    icon: FileCheck2,
    title: 'Review, edit and use the output',
    description:
      'Verify grounded sources, customize the draft or summary, and export cleanly for your next step.',
  },
];

/**
 * 4-step workflow section (#how-it-works) with a connecting line that draws
 * itself on scroll and step badges that pulse once when revealed.
 */
export default function HowItWorks() {
  const [timelineRef, timelineInView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <section
      id="how-it-works"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-navy-900/70 to-navy-950 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            badge="Simple Workflow"
            title="How LexAI Works"
            subtitle="Go from raw recordings, scanned documents, or plain questions to structured legal clarity in four steps."
          />
        </Reveal>

        <div ref={timelineRef} className="relative">
          {/* Desktop connecting line that draws from left to right on scroll */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-0.5 bg-white/10 overflow-hidden rounded-full"
          >
            <div
              style={{
                transform: timelineInView ? 'scaleX(1)' : 'scaleX(0)',
              }}
              className="h-full w-full origin-left bg-gradient-to-r from-accent/40 via-accent to-accent/40 transition-transform duration-1000 ease-out"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((step, index) => {
              const StepIcon = step.icon;
              return (
                <Reveal key={step.number} delay={index * 100}>
                  <div className="group relative flex flex-col items-center text-center glass-card rounded-2xl p-6 pt-8 h-full transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:shadow-[0_14px_36px_rgba(201,162,39,0.14)]">
                    {/* Step icon + number badge that pulses once on reveal */}
                    <div className="relative z-10 w-16 h-16 rounded-2xl bg-navy-900 border border-accent/50 flex items-center justify-center text-accent shadow-[0_0_24px_rgba(201,162,39,0.2)] mb-5 transition-transform duration-300 group-hover:scale-105">
                      <StepIcon className="w-7 h-7" />
                      <span
                        style={{ animationDelay: `${index * 180}ms` }}
                        className={`absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full bg-accent text-navy-950 text-xs font-extrabold flex items-center justify-center shadow ${
                          timelineInView ? 'animate-badge-once' : ''
                        }`}
                      >
                        {step.number}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-semibold text-white mb-2.5 group-hover:text-accent-light transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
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
