import { test, expect } from "@playwright/test";

/**
 * The gallery's publication gate.
 *
 * The academy's photographs show identifiable students and guests, and the academy has not
 * yet confirmed written permission to publish them. Until it does, the gallery is a local
 * development preview and must not exist on a production build. These tests run against a
 * real `next build`, which is precisely where that has to hold — so if someone flips the
 * consent flag, or wires the page into navigation unconditionally, CI says so.
 *
 * When consent IS granted these tests are expected to fail, and should be rewritten then
 * rather than deleted: the replacement should check that the gallery is reachable, indexed
 * and listed. Deleting them would quietly remove the only check on a privacy promise.
 */

test("@xbrowser the gallery is not reachable on a production build", async ({ page }) => {
  const response = await page.goto("/gallery");
  expect(response?.status(), "/gallery must 404 while publication consent is pending").toBe(404);
});

test("no page links to the gallery while it is unpublished", async ({ page }) => {
  for (const route of ["/", "/courses", "/about", "/contact"]) {
    await page.goto(route);
    const links = await page.locator('a[href="/gallery"], a[href*="/gallery"]').count();
    expect(links, `${route} must not link to the unpublished gallery`).toBe(0);
  }
});

test("the sitemap does not list the gallery", async ({ page }) => {
  const response = await page.goto("/sitemap.xml");
  expect(response?.ok()).toBeTruthy();
  expect(await response!.text()).not.toContain("/gallery");
});
