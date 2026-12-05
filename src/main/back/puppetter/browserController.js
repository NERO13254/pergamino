const { default: puppeteer } = require("puppeteer");

let browser = null;
let pageOne = null;
let pageTwo = null;

async function ensureBrowser(args) {
  if (!browser ) {
    browser = await puppeteer.launch({
      headless: false,
      executablePath: args.googlePath
    });
  }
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