import { Code2, Coffee, ConciergeBell, Sparkles } from 'lucide-react';
import { valueCards } from '../data/portfolioData';
import { Reveal, SectionHeader } from './MotionPrimitives';

const iconMap = {
  Code2,
  Coffee,
  ConciergeBell,
  Sparkles,
};

export default function WhatIBring() {
  return (
    <section id="value" className="relative py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow="Value Proposition"
          title="What I Can Bring to Your Team"
          subtitle="Adaptable energy, respectful communication, and reliable execution across technical and people-first environments."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {valueCards.map((card, idx) => {
            const Icon = iconMap[card.iconName] || Sparkles;
            return (
              <Reveal key={card.id} delay={idx * 0.08}>
                <article className="glass-panel glass-panel-hover group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1.5">
                  {/* Subtle hover ambient corner glow */}
                  <div
                    className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full bg-[#648CFF]/0 blur-2xl transition-colors duration-500 group-hover:bg-[#648CFF]/20"
                    aria-hidden="true"
                  />

                  <div>
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 bg-[#101114]/90 text-[#648CFF] transition-all duration-300 group-hover:scale-105 group-hover:border-[#648CFF]/50 group-hover:text-[#F5F3EF]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold uppercase tracking-wide text-[#F5F3EF]">
                      {card.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#A5A7AE]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-white/[0.07] pt-4">
                    <span className="font-[family-name:var(--font-accent)] text-xs font-medium tracking-wide text-[#C6A878]">
                      {card.focusTag}
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
