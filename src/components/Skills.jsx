import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Info } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { Reveal, SectionHeader } from './MotionPrimitives';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-28 lg:py-32">
      <div
        className="pointer-events-none absolute top-1/2 left-0 h-80 w-80 -translate-y-1/2 rounded-full bg-[#648CFF]/8 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Capabilities & Learning"
            title="Professional Skills"
            subtitle="Organized across hospitality, front-desk operations, event coordination, and digital creation."
          />

          {/* Honest Fresher Note */}
          <Reveal className="mb-10 lg:mb-16 max-w-md">
            <div className="flex items-start gap-3 rounded-2xl border border-[#C6A878]/25 bg-[#191C22]/75 px-4 py-3.5 text-xs sm:text-sm text-[#D8D8DC]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A878]" />
              <p className="leading-relaxed">
                Presented honestly as active skills and learning areas suited for entry-level and trainee opportunities—without exaggerated claims.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Category Filter Bar */}
        <Reveal className="mb-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
              selectedCategory === 'all'
                ? 'bg-[#648CFF] text-white shadow-[0_8px_20px_-8px_rgba(100,140,255,0.7)]'
                : 'border border-white/10 bg-[#191C22]/70 text-[#A5A7AE] hover:border-white/25 hover:text-[#F5F3EF]'
            }`}
          >
            All Categories
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#648CFF] text-white shadow-[0_8px_20px_-8px_rgba(100,140,255,0.7)]'
                  : 'border border-white/10 bg-[#191C22]/70 text-[#A5A7AE] hover:border-white/25 hover:text-[#F5F3EF]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </Reveal>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleCategories.map((category, idx) => {
            const isElectric = category.accent === 'electric';
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="glass-panel glass-panel-hover group relative overflow-hidden rounded-3xl p-7 sm:p-8"
              >
                {/* Top Subtle Accent Line */}
                <div
                  className={`absolute inset-x-0 top-0 h-[2px] opacity-60 transition-opacity group-hover:opacity-100 ${
                    isElectric
                      ? 'bg-gradient-to-r from-transparent via-[#648CFF] to-transparent'
                      : 'bg-gradient-to-r from-transparent via-[#C6A878] to-transparent'
                  }`}
                />

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span
                      className={`font-[family-name:var(--font-accent)] text-xs font-semibold tracking-[0.2em] ${
                        isElectric ? 'text-[#648CFF]' : 'text-[#C6A878]'
                      }`}
                    >
                      CATEGORY {category.code}
                    </span>
                    <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-xl font-semibold text-[#F5F3EF]">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#A5A7AE]">{category.subtitle}</p>
                  </div>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#101114]/75 px-3.5 py-2 text-sm text-[#F5F3EF]/90 transition-colors group-hover:border-white/15"
                    >
                      <CheckCircle2
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isElectric ? 'text-[#648CFF]' : 'text-[#C6A878]'
                        }`}
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
