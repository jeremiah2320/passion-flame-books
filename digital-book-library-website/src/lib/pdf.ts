import jsPDF from "jspdf";
import type { Book } from "../data/books";

/**
 * Generate a simple but elegant PDF for a book on the client side.
 * This keeps the site fully self-contained—no hosted PDFs required.
 */
export function generateBookPdf(book: Book, readerName?: string): jsPDF {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 60;

  // ---------- Cover page ----------
  // Dark blue background
  doc.setFillColor(11, 30, 63); // #0B1E3F
  doc.rect(0, 0, pageW, pageH, "F");

  // Gold accent bar
  doc.setFillColor(212, 164, 55);
  doc.rect(margin, 180, 80, 4, "F");

  // Icon
  doc.setTextColor(212, 164, 55);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(64);
  doc.text(book.cover.icon, margin, 250);

  // Title
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(36);
  const titleLines = doc.splitTextToSize(book.title, pageW - margin * 2);
  doc.text(titleLines, margin, 310);

  // Author
  doc.setTextColor(212, 164, 55);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(16);
  doc.text(`by ${book.author}`, margin, 340 + titleLines.length * 6);

  // Footer
  doc.setTextColor(180, 180, 200);
  doc.setFontSize(10);
  doc.text(`${book.category}  •  ${book.publishedYear}`, margin, pageH - 80);
  doc.text(`${book.pages} pages`, margin, pageH - 64);

  // ---------- Title page ----------
  doc.addPage();
  doc.setTextColor(11, 30, 63);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(28);
  doc.text(doc.splitTextToSize(book.title, pageW - margin * 2), margin, 180);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(14);
  doc.setTextColor(100, 100, 120);
  doc.text(book.author, margin, 220);

  doc.setFillColor(212, 164, 55);
  doc.rect(margin, 240, 80, 2, "F");

  doc.setTextColor(40, 40, 50);
  doc.setFontSize(12);
  doc.text(doc.splitTextToSize(book.description, pageW - margin * 2), margin, 280);

  if (readerName) {
    doc.setTextColor(100, 100, 120);
    doc.setFontSize(11);
    doc.text(`Prepared for: ${readerName}`, margin, pageH - 80);
  }

  // ---------- Chapters ----------
  book.chapters.forEach((chapter, idx) => {
    doc.addPage();
    doc.setTextColor(11, 30, 63);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(`CHAPTER ${idx + 1}`, margin, 100);

    doc.setFillColor(212, 164, 55);
    doc.rect(margin, 110, 40, 2, "F");

    doc.setFontSize(22);
    doc.text(chapter, margin, 145);

    // Sample body text (since we don't have real content, generate thematic paragraphs)
    doc.setTextColor(40, 40, 50);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);

    const sample =
      idx === 0
        ? book.sampleExcerpt
        : generateSampleParagraph(chapter, book.title);
    const lines = doc.splitTextToSize(
      sample + "\n\n" + generateSampleParagraph(chapter + " continued", book.title),
      pageW - margin * 2,
    );
    doc.text(lines, margin, 180);
  });

  // ---------- Back matter ----------
  doc.addPage();
  doc.setFillColor(11, 30, 63);
  doc.rect(0, 0, pageW, pageH, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("Thank you for reading.", margin, 260);
  doc.setTextColor(212, 164, 55);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.text(
    doc.splitTextToSize(
      "If this book blessed you, share it with someone who needs it. For more resources, visit our website and join the community.",
      pageW - margin * 2,
    ),
    margin,
    300,
  );

  return doc;
}

function generateSampleParagraph(theme: string, bookTitle: string): string {
  return (
    `On the theme of "${theme}", ${bookTitle} invites readers to reflect deeply on the principles at work in everyday life. ` +
    `Every chapter is crafted to stir thought, inspire action, and draw the reader closer to a life of purpose and clarity. ` +
    `Consider how your own experiences intersect with these truths—and take one small step today to live them out.`
  );
}

export function downloadBookPdf(book: Book, readerName?: string) {
  const doc = generateBookPdf(book, readerName);
  const safeTitle = book.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  doc.save(`${safeTitle}.pdf`);
}
