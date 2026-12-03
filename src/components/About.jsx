import { Compass, GraduationCap, Lightbulb, MapPin, Users, Zap } from 'lucide-react';
import { aboutContent, personalInfo } from '../data/portfolioData';
import { Reveal, SectionHeader } from './MotionPrimitives';

const highlightIcons = [Lightbulb, Zap, Users];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow="Profile & Mindset"
          title={aboutContent.heading}
          subtitle="Grounded in curiosity, practical service etiquette, and a genuine enthusiasm for creating memorable human and digital experiences."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Narrative */}
          <Reveal className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-7 sm:p-10">
              <div className="space-y-5 text-base sm:text-lg leading-relaxed text-[#D8D8DC]">
                {aboutContent.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Career Interest Pills */}
              <div className="mt-8 border-t border-white/[0.08] pt-7">
                <p className="font-[family-name:var(--font-accent)] text-xs font-medium tracking-[0.2em] uppercase text-[#C6A878] mb-3.5">
                  Areas of Professional Interest
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {personalInfo.professionalInterests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-white/10 bg-[#101114]/70 px-3.5 py-1.5 text-xs sm:text-sm text-[#F5F3EF]/90 transition-colors hover:border-[#648CFF]/40"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Snapshot Facts + 3 Personality Highlights */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Reveal delay={0.08}>
              <div className="glass-panel rounded-3xl p-6 sm:p-7">
                <p className="font-[family-name:var(--font-accent)] text-xs font-medium tracking-[0.2em] uppercase text-[#648CFF] mb-4">
                  Candidate Snapshot
                </p>
                <dl className="space-y-3.5 text-sm">
                  <div className="flex items-start justify-between gap-4 border-b border-white/[0.06] pb-3">
                    <dt className="inline-flex items-center gap-2 text-[#A5A7AE]">
                      <GraduationCap className="h-4 w-4 text-[#C6A878]" />
                      Education
                    </dt>
                    <dd className="text-right font-medium text-[#F5F3EF]">
                      Pursuing B.Com (12th Pass)
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-white/[0.06] pb-3">
                    <dt className="inline-flex items-center gap-2 text-[#A5A7AE]">
                      <Compass className="h-4 w-4 text-[#648CFF]" />
                      Experience
                    </dt>
                    <dd className="text-right font-medium text-[#F5F3EF]">
                      Fresher · Entry-Level &amp; Trainee
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="inline-flex items-center gap-2 text-[#A5A7AE]">
                      <MapPin className="h-4 w-4 text-emerald-400" />
                      Location
                    </dt>
                    <dd className="text-right font-medium text-[#F5F3EF]">
                      Ramnagar, Uttarakhand · Open to Relocation
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4">
              {aboutContent.highlights.map((item, idx) => {
                const Icon = highlightIcons[idx];
                return (
                  <Reveal key={item.title} delay={0.14 + idx * 0.06}>
                    <div className="glass-panel glass-panel-hover group flex items-start gap-4 rounded-2xl p-5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#101114] text-[#648CFF] transition-colors group-hover:border-[#648CFF]/40 group-hover:text-[#C6A878]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#F5F3EF]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#A5A7AE]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
