import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";

let server, browser;
async function startPreview() {
  const host = "127.0.0.1";
  const socket = createServer().listen(0, host);
  await once(socket, "listening");
  const { port } = socket.address();
  socket.close();
  await once(socket, "close");
  const url = "http://" + host + ":" + port;
  server = spawn(
    process.execPath,
    [
      fileURLToPath(import.meta.resolve("next/dist/bin/next")),
      "start",
      "-H",
      host,
      "-p",
      String(port),
    ],
    { stdio: "inherit" },
  );
  for (let attempt = 0; attempt < 100 && server.exitCode === null; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(2000) });
      await response.body?.cancel();
      if (response.ok) return url;
      throw new Error("Production preview returned " + response.status);
    } catch (error) {
      if (error.cause?.code !== "ECONNREFUSED") throw error;
      await delay(200);
    }
  }
  throw new Error("Preview failed to start. Run npm run build first.");
}
try {
  const url = process.env.TEST_URL || (await startPreview());
  browser = await chromium.launch({ channel: "chrome", headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await context.newPage();
  const errors = [];
  p.context().on("weberror", (event) => errors.push(event.error().message));
  p.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  p.setDefaultTimeout(10000);
  const response = await p.goto(url, {
    waitUntil: "networkidle",
  });
  assert.equal(response.status(), 200);
  assert.match(response.headers()["x-robots-tag"], /noindex/);
  assert.equal(response.headers()["x-powered-by"], undefined);
  const missing = await p.request.get(new URL("/missing-path", url).href);
  assert.equal(missing.status(), 404);
  assert.match(await missing.text(), /Return to the kingdom/);
  await p.waitForTimeout(1250);
  await p.screenshot({ path: "desktop.jpg" });
  await p.setViewportSize({ width: 390, height: 844 });
  await p.waitForTimeout(500);
  await p.screenshot({ path: "mobile.jpg" });
  await p.emulateMedia({ reducedMotion: "reduce" });
  const click = async (name) =>
    p.getByRole("button", { name, exact: true }).click();
  await click("Menu");
  await p.keyboard.press("Escape");
  await p.getByRole("dialog").waitFor({ state: "hidden" });
  assert.match(
    await p.evaluate(() => document.activeElement.innerText),
    /menu/i,
  );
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
  const second = await p.context().newPage();
  await second.goto(url, { waitUntil: "networkidle" });
  assert.ok(await second.locator("input").isChecked());
  await p.locator("input").uncheck();
  await second.getByText("Saving was turned off in another tab.").waitFor();
  assert.ok(!(await second.locator("input").isChecked()));
  await second.close();
  assert.equal(
    await p.evaluate(() => localStorage.getItem("unwritten-quest-v1")),
    null,
  );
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
  await p.evaluate(() =>
    localStorage.setItem(
      "unwritten-quest-v1",
      JSON.stringify({
        level: 99,
        index: 0,
        answers: {},
        done: [],
        opened: false,
      }),
    ),
  );
  await p.reload();
  await p.getByText(/Saved progress unavailable/).waitFor();
  await click("The North");
  await click("Use your moisturizer");
  assert.deepEqual(errors, []);
  console.log("passed");
} finally {
  server?.kill();
  await browser?.close();
}
