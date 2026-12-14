import {
  BookOpen,
  ClipboardCheck,
  FileText,
  Languages,
  Mic,
  PenTool,
  ScanText,
  Users,
} from 'lucide-react';
import FeatureCard from '../FeatureCard';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';

const FEATURES_LIST = [
  {
    icon: Mic,
    title: 'Speech-to-Text Transcription',
    description:
      'Convert client consultations, hearings, and voice notes into clean, searchable legal transcripts in seconds.',
  },
  {
    icon: Users,
    title: 'Speaker Identification',
    description:
      'Automatically separate and label Lawyer, Client, or Witness dialogue so multi-party records stay structured.',
  },
  {
    icon: ScanText,
    title: 'OCR Document Extraction',
    description:
      'Extract editable, indexed text from scanned petitions, notices, FIRs, contracts, and handwritten annexes.',
  },
  {
    icon: FileText,
    title: 'Case Summarization',
    description:
      'Distill lengthy case files and transcripts into concise executive briefs with timelines and key issues.',
  },
  {
    icon: BookOpen,
    title: 'Legal Research (RAG with sources)',
    description:
      'Ask legal questions and receive answers grounded in statutes, rules, and precedent with verifiable source citations.',
  },
  {
    icon: PenTool,
    title: 'Legal Document Drafting',
    description:
      'Generate structured first drafts of legal notices, affidavits, agreements, and petitions ready for counsel review.',
  },
  {
    icon: ClipboardCheck,
    title: 'Complaint Generation',
    description:
      'Guide citizens step-by-step to turn everyday grievances into well-formatted formal complaints.',
  },
  {
    icon: Languages,
    title: 'Multilingual Support',
    description:
      'Work seamlessly across English, Malayalam, Hindi, and Tamil for both regional consultations and citizen queries.',
  },
];

/**
 * Features section (#features) displaying the 8 core capabilities of LexAI.
 */
export default function Features() {
  return (
    <section id="features" className="relative py-20 sm:py-28 bg-navy-950 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[420px] rounded-full bg-primary/20 blur-[150px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            badge="Core Capabilities"
            title="Everything You Need for Legal Clarity"
            subtitle="Eight purpose-built AI modules designed for accuracy, speed, and accessibility across legal workflows."
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES_LIST.map((feature, index) => (
            <Reveal key={feature.title} delay={(index % 4) * 75}>
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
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
