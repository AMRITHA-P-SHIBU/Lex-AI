import {
  BookCheck,
  FileScan,
  Languages,
  Lock,
  ShieldCheck,
  Users,
} from 'lucide-react';

const TRUST_ITEMS = [
  { icon: Lock, label: 'Encrypted transcripts' },
  { icon: Languages, label: 'Multilingual' },
  { icon: BookCheck, label: 'Source-backed answers' },
  { icon: Users, label: 'Role-based access' },
  { icon: FileScan, label: 'OCR for scanned documents' },
  { icon: ShieldCheck, label: 'Audio never stored' },
];

/**
 * Infinite looping trust marquee strip with soft horizontal edge fade.
 */
export default function TrustMarquee() {
  // Duplicate items so the -50% CSS translate loop is completely seamless
  const loopItems = [...TRUST_ITEMS, ...TRUST_ITEMS];

  return (
    <div
      aria-label="Platform trust highlights"
      className="relative py-5 bg-navy-900/75 overflow-hidden"
    >
      {/* Left & right gradient fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-32 bg-gradient-to-r from-navy-950 to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-32 bg-gradient-to-l from-navy-950 to-transparent z-10"
      />

      <div className="animate-marquee">
        {loopItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={`${item.label}-${idx}`}
              className="inline-flex items-center gap-2.5 px-6 sm:px-8 text-xs sm:text-sm font-medium text-slate-300 whitespace-nowrap"
            >
              <span className="w-7 h-7 rounded-full bg-accent/12 border border-accent/30 flex items-center justify-center text-accent">
                <Icon className="w-3.5 h-3.5" />
              </span>
              <span>{item.label}</span>
              <span className="ml-6 text-accent/40">&bull;</span>
            </div>
          );
        })}
      </div>

      {/* Soft bottom gold gradient divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"
      />
    </div>
  );
}

