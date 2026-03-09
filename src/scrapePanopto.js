// scrapePanopto.js
const puppeteer = require("puppeteer");
const readline = require("readline");

// Helper to wait for user input
function waitForEnter(promptText) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise(resolve => {
    rl.question(promptText, () => {
      rl.close();
      resolve();
    });
  });
}

async function getTranscript(panoptoUrl) {
  // Launch browser with persistent session
  const browser = await puppeteer.launch({
    headless: false, // so user can log in manually
    defaultViewport: null,
    userDataDir: "./browser-session" // keeps cookies
  });

  const page = await browser.newPage();

  // Increase navigation timeout
  await page.setDefaultNavigationTimeout(300000); // 5 minutes

  console.log("Opening Panopto page...");
  await page.goto(panoptoUrl, { waitUntil: "networkidle2", timeout: 0 }); // disable timeout

  console.log("Please log in to Panopto in the browser window.");

  // Let user confirm login
  await waitForEnter("Press Enter here once you have logged in and the video page is visible...");

  // Click transcript tab if it exists
  const transcriptTabSelector = "#transcriptTabHeader";
  const transcriptTab = await page.$(transcriptTabSelector);
  if (transcriptTab) {
    await transcriptTab.click();
    // Wait a moment for transcript entries to appear
    await new Promise(resolve => setTimeout(resolve, 2000));
  } else {
    console.warn("Transcript tab not found. Check the Panopto page layout.");
  }

  // Wait for transcript entries to load
  await page.waitForSelector('li[id^="UserCreatedTranscript-"]', { timeout: 180000 }); // 3 minutes

  // Scrape transcript
  const transcript = await page.evaluate(() => {
    const entries = document.querySelectorAll('li[id^="UserCreatedTranscript-"]');
    return Array.from(entries)
      .map(e => {
        // Grab text span if timestamp exists
        const textSpan = e.querySelector("span:last-child");
        return textSpan ? textSpan.innerText.trim() : e.innerText.trim();
      })
      .join("\n");
  });

  console.log("Transcript successfully scraped.");

  await browser.close();
  return transcript;
}

module.exports = getTranscript;