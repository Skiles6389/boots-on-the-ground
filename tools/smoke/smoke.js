// Loads the game in headless Chromium and fails on a console error,
// a page error, or a missing response for a script, style, or art file.
//
//   NODE_PATH=/tmp/pw/node_modules node tools/smoke/smoke.js

const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "../..");
const REPORT = path.join(ROOT, "tools/sim/nightly-report.md");

function startServer() {
  const types = {
    ".html": "text/html",
    ".js": "text/javascript",
    ".css": "text/css",
    ".webp": "image/webp",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".webmanifest": "application/manifest+json",
  };
  const server = http.createServer((req, res) => {
    const url = (req.url || "/").split("?")[0];
    const rel = url === "/" ? "index.html" : decodeURIComponent(url).replace(/^\/+/, "");
    const file = path.join(ROOT, rel);
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404);
      res.end("missing");
      return;
    }
    res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}

function append(text) {
  fs.appendFileSync(REPORT, text);
  console.log(text);
}

(async () => {
  let chromium;
  try {
    chromium = require("playwright").chromium;
  } catch (err) {
    append("\nSmoke: playwright is not installed (" + err.message + ").\n");
    process.exit(1);
  }
  const server = await startServer();
  const port = server.address().port;
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const problems = [];
  page.on("pageerror", (err) => problems.push("pageerror: " + err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") problems.push("console: " + msg.text());
  });
  page.on("response", (res) => {
    const url = res.url();
    if (url.indexOf("127.0.0.1") < 0) return;
    if (res.status() >= 400) problems.push("HTTP " + res.status() + " " + url);
  });
  await page.goto("http://127.0.0.1:" + port + "/index.html", { waitUntil: "networkidle" });
  await page.waitForFunction(() => window.BOTGArt && window.BOTGArt.ready() && window.BOTG, { timeout: 15000 });
  const after = await page.evaluate(() => {
    window.BOTG.startGame("maple");
    return window.BOTG.state.error || "";
  });
  if (after) problems.push("state.error: " + after);
  await browser.close();
  server.close();
  if (problems.length) {
    append("\nSmoke failed\n" + problems.map((p) => "- " + p).join("\n") + "\n");
    process.exit(1);
  }
  append("\nSmoke: page loaded, Normandy started, no console errors.\n");
})().catch((err) => {
  append("\nSmoke crashed: " + err.message + "\n");
  process.exit(1);
});
