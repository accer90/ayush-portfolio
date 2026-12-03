import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, FileText, Mail, MapPin } from 'lucide-react';
import portraitImg from '../assets/ayush-portrait.jpg';
import { personalInfo } from '../data/portfolioData';
import { MagneticButton } from './MotionPrimitives';

export default function Hero() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 38]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const headingWords = personalInfo.heroHeading.split(' ');

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Subtle Ambient Background Lighting */}
      <div className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-65" aria-hidden="true" />
      <motion.div
        style={prefersReduced ? undefined : { scale: glowScale }}
        className="pointer-events-none absolute -top-36 -left-36 h-[420px] w-[420px] rounded-full bg-[#648CFF]/14 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[-10%] bottom-[5%] h-[380px] w-[380px] rounded-full bg-[#C6A878]/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          {/* Availability Indicator */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#191C22]/80 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="font-[family-name:var(--font-accent)] text-xs font-medium tracking-wide text-[#F5F3EF]">
              {personalInfo.availability}
            </span>
            <span className="hidden sm:inline text-white/20">•</span>
            <span className="hidden sm:inline text-xs text-[#A5A7AE]">
              Relocation Ready
            </span>
          </motion.div>

          {/* Small Intro */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-accent)] text-xs sm:text-sm font-semibold tracking-[0.26em] uppercase text-[#C6A878]"
          >
            {personalInfo.heroEyebrow}
          </motion.p>

          {/* Staggered Editorial Heading */}
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.08] tracking-tight text-[#F5F3EF] sm:text-5xl lg:text-[3.55rem] xl:text-[3.9rem]">
            {headingWords.map((word, idx) => (
              <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-top mr-[0.26em]">
                <motion.span
                  initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.22 + idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`inline-block ${
                    word.startsWith('Digital') || word.startsWith('Ideas')
                      ? 'bg-gradient-to-r from-[#F5F3EF] via-[#DCE6FF] to-[#648CFF] bg-clip-text text-transparent'
                      : ''
                  }`}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Description */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#A5A7AE] sm:text-lg"
          >
            {personalInfo.heroDescription}
          </motion.p>

          {/* Three CTA Buttons */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              as="a"
              href="#projects"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#648CFF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(100,140,255,0.75)] transition-all hover:bg-[#527BFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#648CFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101114]"
            >
              <span>Explore My Portfolio</span>
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              as="a"
              href="#resume"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#191C22]/85 px-6 py-3.5 text-sm font-medium text-[#F5F3EF] backdrop-blur-md transition-all hover:border-[#C6A878]/60 hover:bg-[#1F232B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A878]"
            >
              <FileText className="h-4 w-4 text-[#C6A878]" />
              <span>View My Resume</span>
            </MagneticButton>

            <MagneticButton
              as="a"
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-transparent px-5 py-3.5 text-sm font-medium text-[#A5A7AE] transition-all hover:border-white/25 hover:text-[#F5F3EF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#648CFF]"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </MagneticButton>
          </motion.div>

          {/* Subtle Location & Status Bar */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.76 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 text-xs sm:text-sm text-[#A5A7AE]"
          >
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#648CFF]" />
              {personalInfo.location}
            </span>
            <span className="text-white/15 hidden sm:inline">|</span>
            <span>Pursuing B.Com · Entry-Level &amp; Trainee Roles</span>
          </motion.div>
        </div>

        {/* Right Portrait Column — Untouched Uploaded Photograph */}
        <motion.div
          style={prefersReduced ? undefined : { y: portraitY }}
          initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[390px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[430px]"
        >
          {/* Ambient Rim Light Behind Portrait */}
          <div
            className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-[#648CFF]/22 via-transparent to-[#C6A878]/18 blur-2xl"
            aria-hidden="true"
          />

          {/* Decorative Offset Frame Line */}
          <div
            className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full rounded-[1.85rem] border border-[#C6A878]/25"
            aria-hidden="true"
          />

          {/* Main Portrait Container */}
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/12 bg-[#191C22] p-2.5 shadow-[0_30px_70px_-24px_rgba(0,0,0,0.9)]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] bg-[#14171D]">
              <img
                src={portraitImg}
                alt="Portrait photograph of Ayush Singh Panwar"
                className="h-full w-full object-cover object-top"
                loading="eager"
              />
              {/* Subtle natural bottom gradient for caption legibility */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#101114]/85 via-[#101114]/30 to-transparent"
                aria-hidden="true"
              />

              {/* Refined Minimal Identity Tag */}
              <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between rounded-xl border border-white/12 bg-[#101114]/70 px-4 py-2.5 backdrop-blur-md">
                <div>
                  <p className="font-[family-name:var(--font-display)] text-sm font-medium text-[#F5F3EF]">
                    {personalInfo.fullName}
                  </p>
                  <p className="text-[11px] text-[#A5A7AE]">
                    Ramnagar, Uttarakhand
                  </p>
                </div>
                <span className="rounded-full border border-[#648CFF]/35 bg-[#648CFF]/15 px-2.5 py-0.5 font-[family-name:var(--font-accent)] text-[11px] font-medium text-[#AFC3FF]">
                  Fresher
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
