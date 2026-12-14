import { AlertTriangle, BookMarked } from 'lucide-react';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';

/**
 * About section (#about) explaining the mission of LexAI
 * followed by the mandatory Important Notice disclaimer banner.
 */
export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 bg-gradient-to-b from-navy-900/60 to-navy-950 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            badge="Our Mission"
            title="Bridging Legal Expertise & Public Access"
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="glass-card rounded-3xl p-8 sm:p-10 text-center space-y-5 hover:border-accent/35 transition-colors">
            <div className="animate-float-gentle w-12 h-12 mx-auto rounded-2xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent">
              <BookMarked className="w-6 h-6" />
            </div>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl mx-auto">
              LexAI assists legal professionals in streamlining client intake,
              transcription, statutory research, and document drafting while making
              trustworthy legal information accessible to every citizen in clear,
              approachable language. While LexAI empowers better preparation and
              understanding, it is built as an assistive tool and{' '}
              <span className="text-white font-semibold">
                does not replace professional legal advice
              </span>{' '}
              from a qualified advocate.
            </p>
          </div>
        </Reveal>

        {/* Important Notice Banner */}
        <Reveal delay={150}>
          <div
            role="note"
            className="mt-8 rounded-2xl bg-accent/10 border border-accent/40 px-6 py-5 flex flex-col sm:flex-row items-center justify-center gap-3 text-center sm:text-left shadow-[0_0_28px_rgba(201,162,39,0.12)]"
          >
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-accent shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <p className="text-sm sm:text-base font-medium text-amber-100">
              <span className="font-bold text-accent uppercase tracking-wide mr-2">
                Important Notice:
              </span>
              All AI-generated content is informational and not a substitute for
              legal advice.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Soft gold gradient section divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"
      />
    </section>
  );
}
