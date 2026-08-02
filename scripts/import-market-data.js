#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');

function normalizeTitle(value) {
  return value
    .replace(/[_-]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

function createDetailFromLine(line) {
  const cleaned = line.replace(/\s+/g, ' ').trim();
  if (!cleaned) return null;

  const separatorMatch = cleaned.match(/[:\-–—]/);
  if (!separatorMatch) {
    return {
      title: cleaned,
      code: '',
      icon: '📋'
    };
  }

  const parts = cleaned.split(/[:\-–—]/).map((part) => part.trim()).filter(Boolean);
  if (parts.length === 0) return null;

  return {
    title: parts[0],
    code: parts.length > 1 ? parts.slice(1).join(' - ') : '',
    icon: '📋'
  };
}

function buildDetailsFromText(text) {
  return text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map(createDetailFromLine)
    .filter(Boolean);
}

async function main() {
  const pdfPath = process.argv[2]
    ? path.resolve(process.argv[2])
    : path.join(process.cwd(), 'public', 'uploads', 'market-guidelines.pdf');

  const outputPath = process.argv[3]
    ? path.resolve(process.argv[3])
    : path.join(process.cwd(), 'src', 'data', 'importedMarketData.js');

  if (!fs.existsSync(pdfPath)) {
    console.error(`PDF not found: ${pdfPath}`);
    process.exit(1);
  }

  const data = await pdfParse(pdfPath);
  const marketName = path.basename(pdfPath, path.extname(pdfPath));
  const details = buildDetailsFromText(data.text);

  const importedData = {
    [normalizeTitle(marketName)]: {
      emoji: '📄',
      image: `${marketName.toLowerCase().replace(/\s+/g, '-')}.jpg`,
      description: 'Imported from PDF',
      details
    }
  };

  const content = `export const importedMarketData = ${JSON.stringify(importedData, null, 2)};\n`;
  fs.writeFileSync(outputPath, content, 'utf8');

  console.log(`Imported ${details.length} records from ${path.basename(pdfPath)} into ${path.relative(process.cwd(), outputPath)}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
