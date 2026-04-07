import puppeteer from "puppeteer";

export const crawlWebsite = async (url: string): Promise<string> => {
  const browser = await puppeteer.launch({
    headless: true,
    executablePath:
      "/home/irvan/.cache/puppeteer/chrome/linux-146.0.7680.153/chrome-linux64/chrome",
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-http2", // 🔥 fix utama
      "--disable-gpu",
      "--disable-dev-shm-usage",
      "--disable-features=IsolateOrigins,site-per-process"
    ]
  });

  const page = await browser.newPage();

  // ✅ disguise as real browser
  await page.setUserAgent(
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
  );

  await page.setViewport({ width: 1366, height: 768 });

  // ✅ block resource berat (biar gak crash)
  await page.setRequestInterception(true);
  page.on("request", (req) => {
    const type = req.resourceType();
    if (["image", "stylesheet", "font", "media"].includes(type)) {
      req.abort();
    } else {
      req.continue();
    }
  });

  try {
    await page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 0
    });
  } catch (err) {
    console.log("First attempt failed, retrying...");
    
    // 🔁 retry sekali
    await page.goto(url, {
      waitUntil: "load",
      timeout: 0
    });
  }

  const html = await page.content();

  const cleanHTML = html
  .replace(/api[_-]?key/gi, "REMOVED")
  .replace(/token/gi, "REMOVED")
  .replace(/authorization/gi, "REMOVED");

  await browser.close();

  return cleanHTML;
};