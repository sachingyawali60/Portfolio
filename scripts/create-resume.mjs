import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

const pageWidth = 595;
const pageHeight = 842;
const left = 56;
const right = 56;
const textWidth = pageWidth - left - right;
const accent = "0.09 0.78 0.60";
const ink = "0.08 0.12 0.15";
const muted = "0.30 0.36 0.38";

const blocks = [
  { kind: "name", text: "Sachin Gyawali" },
  { kind: "role", text: "SEO & Growth Marketing Specialist" },
  {
    kind: "contact",
    text: "Kathmandu, Nepal | sachingyawali18@gmail.com | https://www.sachingyawali.com.np | linkedin.com/in/sachin-gyawali-a83524261",
  },
  { kind: "rule" },
  { kind: "section", text: "Profile" },
  {
    kind: "body",
    text: "SEO & Growth Marketing Specialist based in Kathmandu, Nepal. I work across SEO and paid advertising, using practical research and clear measurement.",
  },
  { kind: "section", text: "Work experience" },
  { kind: "job", text: "Digital Marketer | Arogin Healthcare" },
  { kind: "meta", text: "Kathmandu, Nepal | May 2024 - November 2026" },
  { kind: "bullet", text: "Managed SEO and content." },
  { kind: "bullet", text: "Managed Google Ads and Meta Ads." },
  { kind: "bullet", text: "Supported social media campaigns." },
  { kind: "job", text: "Search Engine Optimization Specialist | Top Nepal" },
  { kind: "meta", text: "Kathmandu, Nepal | November 2021 - May 2024" },
  { kind: "bullet", text: "Worked on on-page, off-page, and technical SEO." },
  {
    kind: "bullet",
    text: "Conducted keyword research, optimised content, and researched SEO trends.",
  },
  { kind: "section", text: "Skills" },
  { kind: "category", text: "SEO" },
  {
    kind: "body",
    text: "Technical SEO; On-Page SEO; Off-Page SEO; Local SEO; Keyword Research; Competitor Analysis; SEO Auditing; Content Strategy; Search Intent Analysis; Website Architecture; Crawling and Indexing; Internal Linking; Link Building; Core Web Vitals; Organic Growth Strategy.",
  },
  { kind: "category", text: "Paid advertising" },
  {
    kind: "body",
    text: "Google Ads; Meta Ads; Facebook Advertising; Instagram Advertising; Campaign Management; Campaign Optimization; Lead Generation; Performance Analysis.",
  },
  { kind: "category", text: "Digital marketing" },
  {
    kind: "body",
    text: "Content Marketing; Social Media Marketing; Healthcare Marketing; Digital Marketing Strategy; Analytics and Reporting; Conversion Optimization.",
  },
  { kind: "section", text: "Tools" },
  {
    kind: "body",
    text: "Google Search Console; Google Analytics 4; Google Tag Manager; Semrush; Screaming Frog; Google Keyword Planner; Google Ads; Meta Ads Manager.",
  },
  { kind: "section", text: "Education" },
  {
    kind: "body",
    text: "BCA, Jaya Multiple Campus | Enrolled 2022; final semester",
  },
  {
    kind: "body",
    text: "+2 Computer Science, Aadim National College | 2020 - 2022",
  },
  { kind: "footer", text: "Languages: English, Nepali, Hindi" },
  { kind: "footer", text: "Availability: Open to remote and freelance work" },
];

function escapePdf(text) {
  return text.replaceAll("\\", "\\\\").replaceAll("(", "\\(").replaceAll(")", "\\)");
}

function wrapText(text, fontSize, availableWidth) {
  const maxCharacters = Math.floor(availableWidth / (fontSize * 0.54));
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";

  for (const word of words) {
    const nextLine = line ? `${line} ${word}` : word;
    if (line && nextLine.length > maxCharacters) {
      lines.push(line);
      line = word;
    } else {
      line = nextLine;
    }
  }

  if (line) lines.push(line);
  return lines;
}

function textCommand(text, x, y, font, size, color) {
  return `${color} rg BT ${font} ${size} Tf ${x} ${y} Td (${escapePdf(text)}) Tj ET`;
}

function createPageContent() {
  const commands = [];
  let y = 790;

  for (const block of blocks) {
    if (block.kind === "rule") {
      y -= 4;
      commands.push(`${accent} RG 1 w ${left} ${y} m ${pageWidth - right} ${y} l S`);
      y -= 10;
      continue;
    }

    if (block.kind === "section") {
      y -= 7;
      commands.push(textCommand(block.text.toUpperCase(), left, y, "/F2", 10, accent));
      y -= 14;
      continue;
    }

    const styles = {
      name: { font: "/F2", size: 23, color: ink, gap: 3 },
      role: { font: "/F2", size: 12, color: accent, gap: 5 },
      contact: { font: "/F1", size: 8.2, color: muted, gap: 1 },
      job: { font: "/F2", size: 9.6, color: ink, gap: 1 },
      meta: { font: "/F1", size: 8.2, color: muted, gap: 2 },
      category: { font: "/F2", size: 8.4, color: accent, gap: 1 },
      body: { font: "/F1", size: 8.4, color: ink, gap: 2 },
      bullet: { font: "/F1", size: 8.4, color: ink, gap: 1 },
      footer: { font: "/F1", size: 8.2, color: muted, gap: 1 },
    };
    const style = styles[block.kind];
    const indent = block.kind === "bullet" ? 10 : 0;
    const prefix = block.kind === "bullet" ? "- " : "";
    const lines = wrapText(
      `${prefix}${block.text}`,
      style.size,
      textWidth - indent,
    );

    for (const line of lines) {
      commands.push(
        textCommand(line, left + indent, y, style.font, style.size, style.color),
      );
      y -= style.size + 2;
    }
    y -= style.gap;
  }

  if (y < 40) {
    throw new Error(`Resume content exceeds the page area (bottom position: ${y}).`);
  }

  return commands.join("\n");
}

function createPdf() {
  const stream = createPageContent();
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    `<< /Length ${Buffer.byteLength(stream, "ascii")} >>\nstream\n${stream}\nendstream`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];

  objects.forEach((object, index) => {
    offsets.push(Buffer.byteLength(pdf, "ascii"));
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const xrefOffset = Buffer.byteLength(pdf, "ascii");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(pdf, "ascii");
}

const output = resolve("public/Sachin-Gyawali-Resume.pdf");
writeFileSync(output, createPdf());
console.log(`Created ${output}`);
