import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../Reveal';

/**
 * Bottom call-to-action strip prompting visitors to register.
 */
export default function CTA() {
  return (
    <section className="py-16 bg-gradient-to-r from-navy-900 via-primary/50 to-navy-900 border-t border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="glass-card-gold rounded-3xl px-8 py-10 sm:px-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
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
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-accent text-navy-950 hover:bg-accent-light shadow-[0_0_26px_rgba(201,162,39,0.35)] hover:shadow-[0_0_36px_rgba(201,162,39,0.55)] transition-all shrink-0"
            >
              Register Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

