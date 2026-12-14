import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, CheckCircle2, UserCheck } from 'lucide-react';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';

const LAWYER_CAPABILITIES = [
  'Transcription with Speaker Identification',
  'AI-Powered Legal Research',
  'Document Drafting & Summarization',
  'Secure Case Management',
];

const CITIZEN_CAPABILITIES = [
  'Plain-Language Legal Assistant',
  'Complaint Generation',
  'Rights Information',
];

/**
 * Two side-by-side glassmorphism cards presenting tailored workflows
 * for Lawyers and Citizens.
 */
export default function AudienceCards() {
  return (
    <section className="py-20 sm:py-24 bg-navy-900/60 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            badge="Two Experiences, One Platform"
            title="Tailored for Legal Professionals & Citizens"
            subtitle="Whether you represent clients in court or want to understand your own legal rights, LexAI adapts to your workflow."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: For Lawyers */}
          <Reveal delay={50}>
            <div className="glass-card-gold rounded-3xl p-8 sm:p-10 h-full flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(201,162,39,0.16)]">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-accent/15 border border-accent/40 flex items-center justify-center text-accent">
                    <Briefcase className="w-7 h-7" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-accent/15 text-accent border border-accent/30">
                    Verified Counsel Access
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-2">For Lawyers</h3>
                <p className="text-sm text-slate-300 mb-7 leading-relaxed">
                  Accelerate client consultations, case research, and legal drafting
                  inside an encrypted professional workspace.
                </p>

                <ul className="space-y-3.5 mb-8">
                  {LAWYER_CAPABILITIES.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-slate-200 text-sm sm:text-base">
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl text-sm font-semibold bg-accent text-navy-950 hover:bg-accent-light shadow-[0_0_24px_rgba(201,162,39,0.3)] transition-all"
              >
                Access Dashboard
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          {/* Card 2: For Citizens */}
          <Reveal delay={140}>
            <div className="glass-card rounded-3xl p-8 sm:p-10 h-full flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_16px_48px_rgba(30,58,95,0.4)]">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/60 border border-white/15 flex items-center justify-center text-accent-light">
                    <UserCheck className="w-7 h-7" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-slate-300 border border-white/10">
                    Free &amp; Accessible
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-2">For Citizens</h3>
                <p className="text-sm text-slate-300 mb-7 leading-relaxed">
                  Navigate everyday legal situations with clear explanations, guided
                  complaint drafts, and verified rights information.
                </p>

                <ul className="space-y-3.5 mb-8">
                  {CITIZEN_CAPABILITIES.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-slate-200 text-sm sm:text-base">
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl text-sm font-semibold text-white border border-accent/50 bg-accent/10 hover:bg-accent hover:text-navy-950 transition-all"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

