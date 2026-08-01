import puppeteer from "puppeteer-core";

const OUT = process.argv[2];
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const BASE = "http://localhost:3000";

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: "new",
  args: ["--no-sandbox", "--hide-scrollbars"],
});

async function shotFull(width, height, file, mobile = false) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, isMobile: mobile, deviceScaleFactor: 1 });
  await page.goto(BASE, { waitUntil: "networkidle2", timeout: 30000 }).catch(() => {});
  await new Promise((r) => setTimeout(r, 1500));
  await page.screenshot({ path: `${OUT}/${file}`, fullPage: true });
  await page.close();
  console.log("ok", file);
}

async function shotModalMobile(file) {
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, isMobile: true });
  await page.goto(BASE, { waitUntil: "networkidle2", timeout: 30000 }).catch(() => {});
  await new Promise((r) => setTimeout(r, 1500));
  // clica no primeiro botão "Presentear"
  const botoes = await page.$$("button");
  for (const b of botoes) {
    const txt = await page.evaluate((el) => el.textContent, b);
    if (txt && txt.includes("Presentear")) {
      await b.click();
      break;
    }
  }
  await new Promise((r) => setTimeout(r, 1500));
  await page.screenshot({ path: `${OUT}/${file}` }); // só viewport (modal)
  await page.close();
  console.log("ok", file);
}

await shotFull(390, 844, "mob_full.png", true);
await shotFull(1440, 900, "desk_full.png", false);
await shotModalMobile("mob_modal.png");

await browser.close();
