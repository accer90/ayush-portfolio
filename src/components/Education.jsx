import { GraduationCap } from 'lucide-react';
import { educationList } from '../data/portfolioData';
import { Reveal, SectionHeader } from './MotionPrimitives';

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow="Academic Foundation"
          title="Education"
          subtitle="Building business literacy alongside practical communication and digital skills."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical Timeline Stem */}
          <div
            className="absolute top-6 bottom-6 left-5 w-[1px] bg-gradient-to-b from-[#648CFF] via-[#C6A878]/50 to-white/10 sm:left-7"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {educationList.map((edu, idx) => (
              <Reveal key={edu.id} delay={idx * 0.1}>
                <div className="relative pl-14 sm:pl-20">
                  {/* Timeline Node */}
                  <div
                    className={`absolute top-6 left-2.5 flex h-6 w-6 items-center justify-center rounded-full border sm:left-4 ${
                      edu.isCurrent
                        ? 'border-[#648CFF] bg-[#101114] shadow-[0_0_20px_rgba(100,140,255,0.55)]'
                        : 'border-[#C6A878]/70 bg-[#101114]'
                    }`}
                    aria-hidden="true"
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        edu.isCurrent ? 'bg-[#648CFF]' : 'bg-[#C6A878]'
                      }`}
                    />
                  </div>

                  {/* Card */}
                  <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#101114] text-[#C6A878]">
                          <GraduationCap className="h-4 w-4" />
                        </span>
                        <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#F5F3EF]">
                          {edu.degree}
                        </h3>
                      </div>

                      <span
                        className={`rounded-full border px-3.5 py-1 font-[family-name:var(--font-accent)] text-xs font-medium ${
                          edu.isCurrent
                            ? 'border-[#648CFF]/40 bg-[#648CFF]/15 text-[#AFC3FF]'
                            : 'border-[#C6A878]/40 bg-[#C6A878]/15 text-[#E5CFA8]'
                        }`}
                      >
                        Status: {edu.status}
                      </span>
                    </div>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#A5A7AE]">
                      {edu.focus}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
