# CMLabs Backend Crawler Freelance Test

## 📌 Description

This project is a backend crawler API built using **Node.js, Express,
TypeScript, and Puppeteer**.\
It is designed to crawl websites (SPA, SSR, and PWA) and save the
rendered HTML into local files.

------------------------------------------------------------------------

## 🚀 Tech Stack

-   Node.js
-   Express.js
-   TypeScript
-   Puppeteer

------------------------------------------------------------------------

## 📁 Project Structure

    src/
     ├── app.ts
     ├── app/
     │    └── crawler
     │          ├── crawler.ts
     │          └── routes.ts
     └── utils/
          └── saveFile.ts

    output/

------------------------------------------------------------------------

## ⚙️ Installation

``` bash
npm install
```

------------------------------------------------------------------------

## ▶️ Run Project

``` bash
npm run dev
```

Server will run on:

    http://localhost:3000

------------------------------------------------------------------------

## 🌐 API Endpoint

### Crawl Website

    GET /api/crawl?url={website_url}

### Example

    http://localhost:3000/api/crawl?url=https://cmlabs.co

------------------------------------------------------------------------

## 📂 Output

The crawled HTML files will be saved in:

    /output

Example:

    output/
     ├── cmlabs_co.html
     ├── sequence_day.html
     └── tokopedia_com.html

------------------------------------------------------------------------

## 🌍 Crawled Websites

1.  https://cmlabs.co (SSR)
2.  https://sequence.day (SPA)
3.  https://www.tokopedia.com (Large-scale SPA)

------------------------------------------------------------------------

## ⚠️ Notes

Some modern websites may implement anti-bot protection and advanced
HTTP/2 configurations, which can cause issues such as: - HTTP2 Protocol
Errors - Partial Rendering

To mitigate this, the crawler uses: - Custom User-Agent - HTTP/2 disable
flag - Resource blocking (images, fonts, media) - Retry mechanism

------------------------------------------------------------------------

## 💡 Features

-   Crawl SPA, SSR, and PWA websites
-   Save fully rendered HTML
-   Lightweight resource handling
-   Retry mechanism for unstable websites

------------------------------------------------------------------------

## 📌 Author

Muhamad Irfanul Hadi
