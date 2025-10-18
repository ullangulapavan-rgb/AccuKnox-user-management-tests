import fs from 'fs';

/**
 * Save a screenshot and HTML snapshot of the given Playwright page.
 * Returns an object with { screenshotPath, htmlPath }.
 */
export async function savePageSnapshot(page, prefix = 'snapshot') {
  const dir = 'test-results';
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const ts = Date.now();
  const screenshotPath = `${dir}/${prefix}-${ts}.png`;
  const htmlPath = `${dir}/${prefix}-${ts}.html`;
  try {
    await page.screenshot({ path: screenshotPath, fullPage: true });
    const content = await page.content();
    fs.writeFileSync(htmlPath, content, 'utf8');
  } catch (e) {
    // ignore failures to save artifacts - caller should still handle the original error
  }
  return { screenshotPath, htmlPath };
}
