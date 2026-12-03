import { useState } from 'react';
import { Check, Download, FileCheck2, Printer } from 'lucide-react';
import {
  educationList,
  personalInfo,
  projects,
  resumeSummary,
  skillCategories,
} from '../data/portfolioData';
import { MagneticButton, Reveal, SectionHeader } from './MotionPrimitives';

export default function ResumeSection() {
  const [downloadState, setDownloadState] = useState('idle');

  const handleDownloadPdf = async () => {
    try {
      setDownloadState('generating');
      const { generateResumePdf } = await import('../utils/generateResumePdf');
      generateResumePdf();
      setDownloadState('done');
      window.setTimeout(() => setDownloadState('idle'), 2600);
    } catch {
      setDownloadState('error');
      window.setTimeout(() => setDownloadState('idle'), 3000);
    }
  };

  const handlePrintResume = () => {
    window.print();
  };

  return (
    <section id="resume" className="relative py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end print:hidden">
          <SectionHeader
            eyebrow="Interactive ATS Resume"
            title="My Resume"
            subtitle="Designed in a clean white, black-typography ATS format so recruiters can read, print, or download it immediately."
          />

          {/* Functional Action Buttons */}
          <Reveal className="mb-10 lg:mb-16 flex flex-wrap items-center gap-3.5">
            <MagneticButton
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#648CFF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(100,140,255,0.75)] transition-all hover:bg-[#527BFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#648CFF]"
            >
              {downloadState === 'done' ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>PDF Downloaded</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  <span>
                    {downloadState === 'generating' ? 'Generating PDF...' : 'Download Resume'}
                  </span>
                </>
              )}
            </MagneticButton>

            <MagneticButton
              type="button"
              onClick={handlePrintResume}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#191C22]/90 px-6 py-3.5 text-sm font-medium text-[#F5F3EF] transition-all hover:border-[#C6A878]/60 hover:bg-[#20242C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A878]"
            >
              <Printer className="h-4 w-4 text-[#C6A878]" />
              <span>Print Resume</span>
            </MagneticButton>
          </Reveal>
        </div>

        {downloadState === 'error' && (
          <div
            role="alert"
            className="mb-6 rounded-2xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200 print:hidden"
          >
            Unable to generate the PDF automatically in this browser. Please use the Print Resume button and choose &ldquo;Save as PDF&rdquo;.
          </div>
        )}

        {/* ATS-Friendly White Resume Paper */}
        <Reveal>
          <div className="mx-auto max-w-4xl rounded-3xl border border-white/15 bg-[#191C22]/55 p-3 sm:p-6 shadow-[0_32px_80px_-28px_rgba(0,0,0,0.9)] print:border-0 print:bg-transparent print:p-0 print:shadow-none">
            {/* Subtle ATS Badge Bar */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-2 text-xs text-[#A5A7AE] print:hidden">
              <span className="inline-flex items-center gap-1.5">
                <FileCheck2 className="h-3.5 w-3.5 text-emerald-400" />
                ATS-Readable Single-Flow Layout · Selectable Text PDF
              </span>
              <span>Format: A4 Standard</span>
            </div>

            <article
              id="resume-sheet"
              aria-label="Printable and ATS-friendly resume of Ayush Singh Panwar"
              className="rounded-2xl bg-white px-6 py-8 text-[#111318] shadow-xl sm:px-12 sm:py-12 print:rounded-none print:shadow-none"
            >
              {/* Resume Header */}
              <header className="border-b-2 border-[#111318] pb-5">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111318]">
                      {personalInfo.fullName}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#374151]">
                      {personalInfo.experienceStatus}
                    </p>
                  </div>
                  <div className="text-left sm:text-right text-xs sm:text-sm text-[#1F2937] space-y-0.5">
                    <p>{personalInfo.location}</p>
                    <p>
                      <a href={personalInfo.phoneHref} className="hover:underline">
                        {personalInfo.phone}
                      </a>{' '}
                      ·{' '}
                      <a href={personalInfo.emailHref} className="hover:underline">
                        {personalInfo.email}
                      </a>
                    </p>
                    <p className="text-xs text-[#4B5563]">{personalInfo.relocationNote}</p>
                  </div>
                </div>
              </header>

              {/* Professional Summary */}
              <section className="mt-6">
                <h4 className="border-b border-[#D1D5DB] pb-1 font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.16em] text-[#111318]">
                  Professional Summary
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#1F2937]">
                  {resumeSummary}
                </p>
              </section>

              {/* Career Interests */}
              <section className="mt-6">
                <h4 className="border-b border-[#D1D5DB] pb-1 font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.16em] text-[#111318]">
                  Career Interests
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#1F2937]">
                  {personalInfo.professionalInterests.join('  •  ')}
                </p>
              </section>

              {/* Key Skills */}
              <section className="mt-6">
                <h4 className="border-b border-[#D1D5DB] pb-1 font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.16em] text-[#111318]">
                  Key Skills &amp; Learning Areas
                </h4>
                <div className="mt-3 space-y-2.5 text-sm text-[#1F2937]">
                  {skillCategories.map((category) => (
                    <div key={category.id}>
                      <span className="font-semibold text-[#111318]">{category.title}: </span>
                      <span>{category.skills.join(', ')}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education */}
              <section className="mt-6">
                <h4 className="border-b border-[#D1D5DB] pb-1 font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.16em] text-[#111318]">
                  Education
                </h4>
                <div className="mt-3 space-y-2.5">
                  {educationList.map((edu) => (
                    <div
                      key={edu.id}
                      className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                    >
                      <span className="text-sm font-semibold text-[#111318]">
                        {edu.degree}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-[#374151]">
                        Status: {edu.status}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Personal Projects */}
              <section className="mt-6">
                <h4 className="border-b border-[#D1D5DB] pb-1 font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.16em] text-[#111318]">
                  Personal Projects &amp; Creative Work
                </h4>
                <div className="mt-3 space-y-3.5">
                  {projects.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h5 className="text-sm font-semibold text-[#111318]">
                          {proj.title}
                        </h5>
                        <span className="text-xs font-medium text-[#4B5563]">
                          {proj.badge} · {proj.category}
                        </span>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#374151]">
                        {proj.summary} Tools explored: {proj.tools.join(', ')}.
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Fresher Status & Availability */}
              <section className="mt-6 border-t border-[#E5E7EB] pt-4 text-xs text-[#4B5563] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <span>
                  <strong className="text-[#111318]">Experience Level:</strong> Fresher (Open to Entry-Level &amp; Trainee Roles)
                </span>
                <span>
                  <strong className="text-[#111318]">Relocation:</strong> Open to relocation
                </span>
              </section>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
