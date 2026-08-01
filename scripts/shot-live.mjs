import puppeteer from "puppeteer-core";
const OUT = process.argv[2];
const URL = process.argv[3];
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const browser = await puppeteer.launch({ executablePath: EDGE, headless: "new", args: ["--no-sandbox", "--hide-scrollbars"] });
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 900 });
await page.goto(`${URL}/#presentes`, { waitUntil: "networkidle2", timeout: 40000 }).catch(() => {});
await new Promise((r) => setTimeout(r, 2500));
// conta cards de presente carregados do Supabase
const n = await page.evaluate(() =>
  Array.from(document.querySelectorAll("button")).filter((b) => b.textContent?.includes("Presentear")).length,
);
console.log("cards Presentear encontrados:", n);
await page.screenshot({ path: `${OUT}/live_full.png`, fullPage: true });
await browser.close();
