import { expect, type Page } from "@playwright/test";

export const routes = ["", "schedule", "travel", "stay", "faq", "things-to-do", "registry"];

export async function open(page: Page, path: string) {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("main")).toBeVisible();
}

/** The widths to check in this project: a phone's, or a computer's. */
export function widths(page: Page) {
  const { width = 1440 } = page.viewportSize() ?? {};
  return width < 600 ? [320, 360, 390, 430] : [600, 768, 861, 1024, 1440, 1920];
}
