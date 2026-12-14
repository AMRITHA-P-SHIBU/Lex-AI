import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../Reveal';

/**
 * Bottom call-to-action strip with gradient backdrop, floating blurred orbs,
 * and a glowing shine-sweep Register button.
 */
export default function CTA() {
  return (
    <section className="relative py-20 bg-gradient-to-r from-navy-950 via-primary/45 to-navy-950 overflow-hidden">
      {/* Floating blurred orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/4 w-72 h-72 rounded-full bg-accent/18 blur-[110px] animate-aurora-a"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 right-1/4 w-80 h-80 rounded-full bg-sky-500/15 blur-[120px] animate-aurora-b"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="glass-card-gold rounded-3xl px-8 py-10 sm:px-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Ready to get started?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-300">
                Choose your Lawyer or Citizen account and experience LexAI today.
              </p>
            </div>

            <Link
              to="/register"
              className="btn-shine group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-accent text-navy-950 hover:bg-accent-light shadow-[0_0_28px_rgba(201,162,39,0.4)] hover:shadow-[0_0_40px_rgba(201,162,39,0.65)] transition-all shrink-0"
            >
              Register Now
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
