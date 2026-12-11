const puppeteer = require("puppeteer-core");

let browser = null;
let pageOne = null;
let pageTwo = null;

async function ensureBrowser(args) {
  // Verifica tanto si es null como si perdió la conexión
  if (!browser || !browser.connected) {
    browser = await puppeteer.launch({
      headless: false,
      executablePath: args.googlePath
    });

    // Limpia todo automáticamente si cierras el navegador a mano o crashea
    browser.on("disconnected", () => {
      browser = null;
      pageOne = null;
      pageTwo = null;
    });
  }

  process.on("exit", () => {
    if (browser) browser.close().catch(() => {});
  });
}

async function page1(args) {
  await ensureBrowser(args);
  if (!pageOne || pageOne.isClosed()) {
    pageOne = await browser.newPage();
  }
  return pageOne;
}

async function page2(args) {
  await ensureBrowser(args);
  if (!pageTwo || pageTwo.isClosed()) {
    pageTwo = await browser.newPage();
  }
  return pageTwo;
}

module.exports = {
  page1,
  page2,
  browserRef: () => browser
};