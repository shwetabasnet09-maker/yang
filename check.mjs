import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  p.on("pageerror", console.error);
  p.setDefaultTimeout(10000);
  await p.goto(process.env.TEST_URL || "http://localhost:3078/", {
    waitUntil: "networkidle",
  });
  await p.waitForTimeout(1250);
  await p.screenshot({ path: "desktop.jpg" });
  await p.setViewportSize({ width: 390, height: 844 });
  await p.waitForTimeout(500);
  await p.screenshot({ path: "mobile.jpg" });
  await p.emulateMedia({ reducedMotion: "reduce" });
  const click = async (name) =>
    p.getByRole("button", { name, exact: true }).click();
  await p.getByText("Enter Our Little Kingdom").click();
  await click("Send a little warmth across the map");
  await click("Send another kiss");
  assert.match(await p.locator(".warmth").innerText(), /hug/);
  await p.getByText("Play our game").click();
  await click("The North");
  await click("Use your moisturizer");
  await click("Continue");
  await click("Skip question");
  await p.locator("textarea").fill("test");
  await click("Continue");
  await click("Behind the camera");
  await click("Back");
  assert.equal(await p.locator("textarea").inputValue(), "test");
  await click("Skip level");
  await click("The Crossroads");
  await click("A spontaneous midnight call");
  await click("Skip level");
  await click("Across the Narrow Sea");
  await click("Skip question");
  await click("Skip level");
  await click("The Dragon’s Challenge");
  await click("Reveal a dare");
  await click("Maybe later");
  await click("Skip level");
  await click("A Dream of Spring");
  await click("Continue without answering");
  await click("Open the treasure");
  await click("Review your answers");
  assert.match(await p.locator("dialog").innerText(), /test/);
  const dl = p.waitForEvent("download");
  await click("Download");
  const file = await dl;
  assert.equal(file.suggestedFilename(), "my-answers.txt");
  assert.match(
    (await import("node:fs")).readFileSync(await file.path(), "utf8"),
    /test/,
  );
  await click("Close");
  assert.equal(
    await p.evaluate(() => localStorage.getItem("unwritten-quest-v1")),
    null,
  );
  await p.locator("input").check();
  await p.reload({ waitUntil: "networkidle" });
  await p.getByText("Collect your care package").click();
  await p.locator("input").uncheck();
  for (const gift of await p.locator(".gifts button").all()) {
    await gift.click();
    await click("Close");
  }
  await click("Discover another little thing");
  await click("I Need a Hug");
  await click("Make Me Smile");
  await p.locator(".wishmap button").first().click();
  await click("Close");
  await click("Break the Wax Seal");
  await p.getByText("Into the new year").click();
  assert.equal(
    await p.evaluate(() => document.documentElement.scrollWidth),
    390,
  );
  p.on("dialog", (d) => d.accept());
  await p.getByText("Replay the game").click();
  for (const name of [
    "The North",
    "The Crossroads",
    "Across the Narrow Sea",
    "The Dragon’s Challenge",
    "A Dream of Spring",
  ]) {
    await click(name);
    await click(
      name === "A Dream of Spring" ? "Maybe another day" : "Skip level",
    );
  }
  await click("Open the treasure");
  await click("Review your answers");
  assert.match(await p.locator("dialog").innerText(), /No answers yet/);
  console.log("passed");
} finally {
  await browser.close();
}
