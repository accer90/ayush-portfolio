import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0C0D10] py-12 print:hidden">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center lg:px-12">
        <div>
          <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#F5F3EF]">
            {personalInfo.fullName}
          </p>
          <p className="mt-1 text-sm text-[#A5A7AE]">
            {personalInfo.location} · {personalInfo.availability}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[#A5A7AE] transition-colors hover:text-[#F5F3EF]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#home"
          aria-label="Back to top"
          className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#191C22] px-4 py-2 text-xs font-medium text-[#F5F3EF] transition-colors hover:border-[#648CFF]/50"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-white/[0.06] px-5 pt-6 text-xs text-[#7D8089] sm:px-8 lg:px-12 flex flex-col sm:flex-row justify-between gap-2">
        <span>© {CURRENT_YEAR} {personalInfo.fullName}. Personal Portfolio &amp; Interactive Resume.</span>
        <span>Built with clarity, honesty, and attention to detail.</span>
      </div>
    </footer>
  );
}
