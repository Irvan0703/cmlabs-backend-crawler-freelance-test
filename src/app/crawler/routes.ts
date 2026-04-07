import { Router } from "express";
import { crawlWebsite } from "./crawler";
import { saveHTML } from "../../utils/saveFile";

const router = Router();

router.get("/crawl", async (req, res) => {
  try {
    const url = req.query.url as string;

    if (!url) {
      return res.status(400).json({ message: "URL is required" });
    }

    const html = await crawlWebsite(url);

    const filename = url.replace(/https?:\/\//, "").replace(/[^\w]/g, "_");
    const filePath = saveHTML(filename, html);

    res.json({
      message: "Crawling success",
      file: filePath
    });
  } catch (error: any) {
    console.error("ERROR DETAIL:", error); // 👈 ini penting

    res.status(500).json({
        message: "Error crawling",
        error: error.message || error.toString()
    });
  }
});

export default router;