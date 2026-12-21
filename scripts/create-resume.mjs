import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

const lines = [
  { text: "Sachin Gyawali", size: 24, bold: true, gap: 7 },
  { text: "SEO & Growth Marketing Specialist", size: 14, bold: true, gap: 7 },
  { text: "Kathmandu, Nepal", size: 11, gap: 2 },
  { text: "sachingyawali18@gmail.com", size: 11, gap: 2 },
  { text: "linkedin.com/in/sachin-gyawali-a83524261", size: 11, gap: 18 },
  { text: "Profile", size: 16, bold: true, gap: 7 },
  {
    text: "I am Sachin Gyawali, an SEO & Growth Marketing Specialist based in",
    size: 11,
    gap: 2,
  },
  {
    text: "Kathmandu, Nepal. I work across SEO and paid advertising, using",
    size: 11,
    gap: 2,
  },
  {
    text: "practical research and clear measurement.",
    size: 11,
    gap: 7,
  },
  {
    text: "My experience includes 4+ years in SEO and 1.5+ years each in",
    size: 11,
    gap: 2,
  },
  {
    text: "Meta Ads and Google Ads.",
    size: 11,
    gap: 18,
  },
  { text: "Education", size: 16, bold: true, gap: 7 },
  {
    text: "BCA, Jaya Multiple Campus, 2022 - present (final semester)",
    size: 11,
    gap: 2,
  },
  {
    text: "+2 Computer Science, Aadim National College, 2020 - 2022",
    size: 11,
    gap: 18,
  },
  { text: "Languages", size: 16, bold: true, gap: 7 },
  { text: "English, Nepali, Hindi", size: 11, gap: 18 },
  { text: "Availability", size: 16, bold: true, gap: 7 },
  { text: "Open to remote and freelance work", size: 11, gap: 18 },
];

function escapePdf(text) {
  return text.replaceAll("\\", "\\\\").replaceAll("(", "\\(").replaceAll(")", "\\)");
}

function createPdf() {
  let y = 790;
  const commands = [];

  for (const line of lines) {
    const font = line.bold ? "/F2" : "/F1";
    commands.push(
      `BT ${font} ${line.size} Tf 72 ${y} Td (${escapePdf(line.text)}) Tj ET`,
    );
    y -= line.size + line.gap;
  }

  const stream = commands.join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];

  objects.forEach((object, index) => {
    offsets.push(Buffer.byteLength(pdf));
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const xrefOffset = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(pdf);
}

const output = resolve("public/Sachin-Gyawali-Resume.pdf");
writeFileSync(output, createPdf());
console.log(`Created ${output}`);
