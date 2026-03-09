// parseSlides.js
const fs = require("fs");
const { PDFParse } = require("pdf-parse");

async function parseSlides(pdfPath) {
  // Read PDF file into buffer
  const dataBuffer = fs.readFileSync(pdfPath);
  
  // Convert Buffer to Uint8Array for pdf-parse
  const typedArray = new Uint8Array(dataBuffer);

  // Parse the PDF
  const parser = new PDFParse({ data: typedArray });

  // Extract the text
  const result = await parser.getText();

  await parser.destroy();

  return result.text;
}

module.exports = parseSlides;