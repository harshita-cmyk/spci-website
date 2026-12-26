import { test, expect } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
for (const path of [
  "/",
  "/event",
  "/shadowing",
  "/volunteer",
  "/joinus",
  "/our-team",
]) {
  test(path, async ({ page }) => {
    await page.goto(path, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual(
      [],
    );
  });
}
test("navigation and motion", async ({ page }) => {
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu" });
  if (await menu.isVisible()) {
    await menu.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Our Team" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
  }
  await page.getByText("Pause logo animation").click();
  await expect(page.locator(".track")).toHaveCSS(
    "animation-play-state",
    "paused",
  );
  await page.getByText("Resume logo animation").click();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".track")).toHaveCSS("animation-name", "none");
});
test("program and contact destinations", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Programs" }).click();
  for (const [name, path] of [
    ["Volunteering", "volunteer"],
    ["Shadowing", "shadowing"],
  ]) {
    await page.getByRole("link", { name }).press("Enter");
    await expect(page).toHaveURL("/" + path);
    await page.goBack();
  }
  for (const [name, path] of [
    ["Our Team", "our-team"],
    ["Join Us", "joinus"],
  ]) {
    const button = page.getByRole("button", { name: "Menu" });
    if (await button.isVisible()) await button.click();
    await page.getByRole("navigation").getByText(name).click();
    await expect(page).toHaveURL("/" + path);
  }
  await expect(
    page.getByText("2025-26 Board Application").first(),
  ).toHaveAttribute("href", /^https:\/\/docs.google.com\/forms\//);
});

test("footer credit and contributor links", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator("footer");
  await expect(footer).toHaveText(
    "Designed with <3 by Harshita, Kimberley, Gina, Bailey",
  );
  await expect(footer.locator("strong")).toHaveText("<3");
  const profiles = footer.locator('a[href*="linkedin.com/in/"]');
  await expect(profiles).toHaveCount(4);
  for (const [i, slug] of [
    "harshita-kukreja-28h",
    "kimberleywu",
    "gina-namkung",
    "bailey-m-owens",
  ].entries()) {
    await expect(profiles.nth(i)).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/" + slug + "/",
    );
  }
});

test("only independently focusable icons link to published profiles", async ({
  page,
}) => {
  await page.goto("/our-team");
  const cards = page.locator("main article");
  await expect(cards).toHaveCount(12);
  await expect(cards.locator("a")).toHaveCount(11);
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  for (const card of await cards.all()) {
    const name = await card.getByRole("heading").innerText();
    const link = card.getByRole("link");
    if (name === "Mili Pavagadhi") {
      await expect(link).toHaveCount(0);
      continue;
    }
    await page.keyboard.press("Tab");
    await expect(link).toBeFocused();
    await expect(link).toHaveAccessibleName(name + " on LinkedIn");
    await expect(link).toHaveAttribute(
      "href",
      /^https:\/\/www\.linkedin\.com\/in\//,
    );
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    await expect(link).toHaveCSS("outline-style", "solid");
    await expect(link).toHaveText("");
    await expect(link.locator("svg")).toBeVisible();
    const box = await link.boundingBox();
    expect(box?.width).toBe(44);
    expect(box?.height).toBe(44);
  }
});
