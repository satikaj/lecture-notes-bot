// index.js
const fs = require("fs");
const readline = require("readline");
const getTranscript = require("./scrapePanopto");
const parseSlides = require("./parseSlides");
const buildPrompt = require("./promptBuilder");

// Helper to ask user input
function askQuestion(query) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  return new Promise(resolve => rl.question(query, ans => {
    rl.close();
    resolve(ans);
  }));
}

// Strip surrounding single quotes if present
function cleanPath(path) {
  path = path.trim();
  if (path.startsWith("'") && path.endsWith("'")) {
    path = path.slice(1, -1);
  }
  return path;
}

async function run() {
  try {
    // Get Panopto URL
    const panoptoUrl = await askQuestion("Enter the Panopto video URL: ");

    // Get slides path
    let slidesPath = await askQuestion("Enter the path to the PDF slides: ");
    slidesPath = cleanPath(slidesPath);

    // Get learning outcomes
    console.log("Enter the learning outcomes for the lecture. Enter a blank line to finish:");
    const outcomes = [];
    while (true) {
      const line = await askQuestion("> ");
      if (!line.trim()) break;
      outcomes.push(line);
    }
    const outcomesText = outcomes.join("\n");

    // Scrape transcript
    console.log("Scraping Panopto transcript...");
    const transcript = (await getTranscript(panoptoUrl)) || "";
    console.log(`Transcript length: ${transcript.length} characters`);

    // Parse slides
    console.log("Parsing PDF slides...");
    const slidesText = (await parseSlides(slidesPath)) || "";
    console.log(`Slides text length: ${slidesText.length} characters`);

    // Build prompt
    const prompt = buildPrompt(transcript, slidesText, outcomesText);

    // Save prompt to plain text file
    const outputPath = "lecture_prompt.txt";
    fs.writeFileSync(outputPath, prompt, { encoding: "utf8" });
    console.log(`Prompt saved to ${outputPath}`);
  } catch (err) {
    console.error("Error:", err);
  }
}

run();