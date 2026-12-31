import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = ["/", "/projects", "/projects/type/residential", "/projects/courtyard-house"];

for (const path of pages) {
  test(`${path} is accessible, fits the screen and logs no errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));

    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("navigates to a project from the filtered list", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("link", { name: "Commercial (1)" }).click();
  await page.getByRole("link", { name: "Olive Market Hall" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Olive Market Hall");
});

test("mobile menu opens, closes with Escape and navigates", async ({ page, isMobile }) => {
  test.skip(!isMobile, "The menu exists on small screens only");
  await page.goto("/");
  const dialog = page.getByRole("dialog");

  await page.getByRole("button", { name: "Menu" }).click();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();

  await page.getByRole("button", { name: "Menu" }).click();
  await dialog.getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(dialog).toBeHidden();
});

test("serves the CV, security headers and a real 404", async ({ page, request }) => {
  const home = await request.get("/");
  expect(home.headers()["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(home.headers()["x-content-type-options"]).toBe("nosniff");

  await page.goto("/");
  const cv = await page.getByRole("link", { name: "Download CV" }).getAttribute("href");
  expect((await request.get(cv!)).ok()).toBe(true);

  expect((await request.get("/projects/unknown")).status()).toBe(404);
});
