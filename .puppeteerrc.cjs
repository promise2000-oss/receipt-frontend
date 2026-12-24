module.exports = {
  // Vercel uses @sparticuz/chromium; local development keeps Puppeteer's
  // managed Chrome download.
  skipDownload: Boolean(process.env.VERCEL),
};
