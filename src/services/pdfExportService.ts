import { jsPDF } from "jspdf";
import type { CurrencyCode, Itinerary } from "@/src/types/travel";
import { convertCurrency, formatMoney } from "./currencyService";

export function exportItineraryToPdf(
  itinerary: Itinerary,
  displayCurrency?: CurrencyCode
): void {
  const currency = displayCurrency || itinerary.currency;
  const convert = (val: number) => convertCurrency(val, itinerary.currency, currency);

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let y = 0;

  const navy: [number, number, number] = [20, 43, 69];
  const blue: [number, number, number] = [52, 120, 246];
  const muted: [number, number, number] = [100, 116, 139];
  const sand: [number, number, number] = [241, 235, 221];
  const border: [number, number, number] = [226, 232, 240];

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 18) {
      doc.addPage();
      y = 20;
    }
  };

  // Cover Header Banner
  doc.setFillColor(...navy);
  doc.rect(0, 0, pageWidth, 54, "F");

  doc.setTextColor(180, 204, 236);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text("DREAMTRIP AI  ·  PERSONALIZED ITINERARY", margin, 16);

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  const titleLines = doc.splitTextToSize(itinerary.title, contentWidth);
  doc.text(titleLines.slice(0, 2), margin, 28);

  doc.setTextColor(220, 231, 245);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  const metaLine = `${itinerary.destination}, ${itinerary.country}   ·   ${itinerary.days.length} Days   ·   ${itinerary.request.travelers}   ·   Est. ${formatMoney(convert(itinerary.totalEstimatedCost), currency)}`;
  doc.text(metaLine, margin, 45);

  y = 66;

  // Overview
  doc.setTextColor(...navy);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  const overviewLines = doc.splitTextToSize(itinerary.overview, contentWidth);
  doc.text(overviewLines, margin, y);
  y += overviewLines.length * 5.2 + 5;

  // Planning Notice
  doc.setFillColor(...sand);
  doc.roundedRect(margin, y, contentWidth, 12, 2, 2, "F");
  doc.setTextColor(...navy);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text(
    "Planning estimate notice: Costs, travel times, and neighborhood ideas are planning guides—not live bookings or fares.",
    margin + 4,
    y + 7.4
  );
  y += 20;

  // Day-by-Day Section
  for (const day of itinerary.days) {
    ensureSpace(34);

    doc.setDrawColor(...blue);
    doc.setLineWidth(0.7);
    doc.line(margin, y, pageWidth - margin, y);
    y += 7;

    doc.setTextColor(...blue);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.text(`DAY ${day.dayNumber}  ·  ${day.neighborhood.toUpperCase()}`, margin, y);

    doc.setTextColor(...muted);
    doc.setFont("helvetica", "normal");
    doc.text(
      `Est. ${formatMoney(convert(day.estimatedCost), currency)}`,
      pageWidth - margin,
      y,
      { align: "right" }
    );
    y += 5.5;

    doc.setTextColor(...navy);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text(day.title, margin, y);
    y += 5.5;

    doc.setTextColor(...muted);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    const sumLines = doc.splitTextToSize(day.summary, contentWidth);
    doc.text(sumLines, margin, y);
    y += sumLines.length * 4.4 + 4;

    for (const act of day.activities) {
      const descLines = doc.splitTextToSize(act.description, contentWidth - 28);
      const blockHeight = Math.max(16, 10 + descLines.length * 4.1);
      ensureSpace(blockHeight + 4);

      doc.setTextColor(...navy);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.text(act.time, margin, y + 3);

      doc.setTextColor(...muted);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.text(act.timeOfDay, margin, y + 7);

      doc.setTextColor(...navy);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text(act.title, margin + 28, y + 3);

      if (act.estimatedCost > 0) {
        doc.setTextColor(...muted);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8.5);
        doc.text(
          `~${formatMoney(convert(act.estimatedCost), currency)}`,
          pageWidth - margin,
          y + 3,
          { align: "right" }
        );
      }

      doc.setTextColor(71, 85, 105);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.8);
      doc.text(descLines, margin + 28, y + 8);
      y += descLines.length * 4.1 + 10.5;

      doc.setDrawColor(...border);
      doc.setLineWidth(0.25);
      doc.line(margin + 28, y - 3, pageWidth - margin, y - 3);
    }

    y += 5;
  }

  // Expense Breakdown
  ensureSpace(45);
  doc.setTextColor(...navy);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Estimated Budget Breakdown", margin, y);
  y += 7;

  for (const exp of itinerary.expenseBreakdown) {
    ensureSpace(11);
    doc.setTextColor(...navy);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.text(exp.category, margin, y);
    doc.text(formatMoney(convert(exp.amount), currency), pageWidth - margin, y, {
      align: "right",
    });
    y += 4.3;
    doc.setTextColor(...muted);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.3);
    doc.text(doc.splitTextToSize(exp.notes, contentWidth), margin, y);
    y += 6.5;
  }

  // Accommodations
  ensureSpace(42);
  y += 4;
  doc.setTextColor(...navy);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Recommended Areas to Stay", margin, y);
  y += 7;

  for (const acc of itinerary.accommodations) {
    ensureSpace(18);
    doc.setTextColor(...navy);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(`${acc.neighborhood}  ·  ${acc.stayStyle}`, margin, y);
    y += 4.5;
    doc.setTextColor(...blue);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.text(`${acc.vibe}  ·  ${acc.estimatedNightlyRange}`, margin, y);
    y += 4.5;
    doc.setTextColor(...muted);
    doc.setFontSize(8.5);
    const lines = doc.splitTextToSize(acc.whyStayHere, contentWidth);
    doc.text(lines, margin, y);
    y += lines.length * 4 + 4;
  }

  // Travel Tips
  ensureSpace(42);
  y += 3;
  doc.setTextColor(...navy);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Essential Travel Tips", margin, y);
  y += 7;

  for (const tip of itinerary.travelTips) {
    const lines = doc.splitTextToSize(`${tip.topic}: ${tip.detail}`, contentWidth);
    ensureSpace(lines.length * 4.5 + 4);
    doc.setTextColor(...navy);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(lines, margin, y);
    y += lines.length * 4.3 + 2.5;
  }

  // Footer page numbers
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setTextColor(...muted);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(
      `DREAMTRIP AI  ·  Your dream trip starts here.`,
      margin,
      pageHeight - 8
    );
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin, pageHeight - 8, {
      align: "right",
    });
  }

  const safeSlug = itinerary.destination
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  doc.save(`dreamtrip-ai-${safeSlug || "itinerary"}.pdf`);
}
