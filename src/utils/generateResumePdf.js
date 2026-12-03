import { jsPDF } from 'jspdf';
import {
  educationList,
  personalInfo,
  projects,
  resumeSummary,
  skillCategories,
} from '../data/portfolioData.js';

/**
 * Generates an ATS-readable, black-on-white A4 PDF resume with selectable text.
 */
export function generateResumePdf({ download = true } = {}) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2;
  let y = 18;

  const ensureSpace = (neededHeight = 12) => {
    if (y + neededHeight > pageHeight - 16) {
      doc.addPage();
      y = 18;
    }
  };

  const drawSectionHeading = (title) => {
    ensureSpace(12);
    y += 4;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(17, 19, 24);
    doc.text(title.toUpperCase(), marginX, y);
    y += 2;
    doc.setDrawColor(200, 204, 212);
    doc.setLineWidth(0.35);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 5;
  };

  // Header: Name & Contact Information
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(19);
  doc.setTextColor(17, 19, 24);
  doc.text(personalInfo.fullName, marginX, y);

  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(55, 65, 81);
  doc.text(
    `${personalInfo.location}  |  ${personalInfo.phone}  |  ${personalInfo.email}`,
    marginX,
    y
  );

  y += 4.8;
  doc.text(
    `Status: ${personalInfo.experienceStatus}  |  ${personalInfo.relocationNote}`,
    marginX,
    y
  );

  y += 3.5;
  doc.setDrawColor(17, 19, 24);
  doc.setLineWidth(0.6);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 3;

  // Professional Summary
  drawSectionHeading('Professional Summary');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(31, 41, 55);
  const summaryLines = doc.splitTextToSize(resumeSummary, contentWidth);
  doc.text(summaryLines, marginX, y);
  y += summaryLines.length * 4.4;

  // Career Interests
  drawSectionHeading('Career Interests');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(31, 41, 55);
  const interestsText = personalInfo.professionalInterests.join('  •  ');
  const interestLines = doc.splitTextToSize(interestsText, contentWidth);
  doc.text(interestLines, marginX, y);
  y += interestLines.length * 4.4;

  // Key Skills
  drawSectionHeading('Key Skills & Learning Areas');
  skillCategories.forEach((cat) => {
    ensureSpace(12);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(17, 19, 24);
    doc.text(`${cat.title}:`, marginX, y);
    y += 4.2;

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(31, 41, 55);
    const wrapped = doc.splitTextToSize(cat.skills.join(', '), contentWidth);
    doc.text(wrapped, marginX, y);
    y += wrapped.length * 4.2 + 2;
  });

  // Education
  drawSectionHeading('Education');
  educationList.forEach((edu) => {
    ensureSpace(10);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(17, 19, 24);
    doc.text(edu.degree, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(55, 65, 81);
    doc.text(`Status: ${edu.status}`, pageWidth - marginX, y, { align: 'right' });
    y += 5;
  });

  // Personal Projects & Creative Work
  drawSectionHeading('Personal Projects & Creative Work');
  projects.forEach((proj) => {
    ensureSpace(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(17, 19, 24);
    doc.text(`${proj.title} (${proj.badge})`, marginX, y);

    y += 4.3;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(31, 41, 55);
    const descLines = doc.splitTextToSize(
      `${proj.summary} Tools explored: ${proj.tools.join(', ')}.`,
      contentWidth
    );
    doc.text(descLines, marginX, y);
    y += descLines.length * 4.2 + 1.8;
  });

  if (download) {
    doc.save('Ayush_Singh_Panwar_Resume.pdf');
  }
  return doc;
}
