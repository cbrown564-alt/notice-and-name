// Run with bun tools/glyphs.mjs <local Exact web URL>. Uses a fresh browser
// profile so the preview never reads the person's saved responses.
import { strict as assert } from "node:assert";
import { resolve } from "node:path";
import { chapters } from "../content.ts";

const url = new URL(process.argv[2]);
assert(["localhost", "127.0.0.1", "[::1]"].includes(url.hostname));
const exact = resolve(process.env.EXACT ?? "../expo/exact");
const { chromium } = await import(resolve(exact, "node_modules/playwright-core/index.mjs"));
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const colorScheme of ["light", "dark"]) {
    const reducedMotion = colorScheme === "dark" ? "reduce" : "no-preference";
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, colorScheme, reducedMotion });
    const byId = id => page.getByTestId(id);
    const capture = name => page.screenshot({ path: `.exact/glyph-${name}-${colorScheme}.png` });
    const select = async name => {
      const tab = byId("tab-" + name);
      await tab.click();
      await page.locator(`[data-testid="tab-${name}"][aria-selected="true"]`).waitFor();
      assert.equal(await byId("tabs").getByRole("tab", { selected: true }).count(), 1);
      assert.ok((await tab.boundingBox()).height >= 44);
    };
    await page.goto(url.href);
    await byId("welcome").waitFor();
    await page.evaluate(() => document.fonts.ready);
    await capture("today");
    await select("atlas");
    await byId("atlas-angling").waitFor({ state: "attached" });
    const groups = [];
    for (const chapter of chapters) {
      const drawings = [];
      for (const id of chapter.conceptIds) {
        const svg = byId("atlas-" + id).locator("svg").first();
        const drawing = await svg.evaluate(node => {
          const rect = node.getBoundingClientRect();
          if (rect.width !== 48 || rect.height !== 48 || node.childElementCount < 2 ||
              !node.querySelector("g path,g circle")) throw Error("Missing illustration");
          // Exact can supply both SVG geometry and paint through scoped CSS.
          const copy = node.cloneNode(true);
          const originals = [node, ...node.querySelectorAll("*")];
          [copy, ...copy.querySelectorAll("*")].forEach((part, index) => {
            const style = getComputedStyle(originals[index]);
            for (const key of ["fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin",
              "stroke-dasharray", "opacity", "x", "y", "rx", "ry", "cx", "cy", "r", "width", "height",
              "transform", "transform-origin"]) part.style.setProperty(key, style.getPropertyValue(key));
          });
          return copy.outerHTML;
        });
        drawings.push(drawing);
      }
      groups.push([chapter.name, drawings]);
    }
    await capture("atlas");
    await byId("atlas-angling").click();
    const keep = byId("keep-angling-partner-request");
    await keep.click();
    assert.equal(await keep.getAttribute("aria-pressed"), "true");
    const check = keep.locator("svg path").last();
    const duration = await check.evaluate(node => getComputedStyle(node).transitionDuration);
    assert.equal(duration === "0s", reducedMotion === "reduce");
    await page.waitForTimeout(380);
    assert.equal(await check.evaluate(node => getComputedStyle(node).opacity), "1");
    await keep.screenshot({ path: `.exact/glyph-keep-${colorScheme}.png` });
    await select("yours");
    await byId("kept-angling-partner-request").waitFor({ state: "attached" });
    await byId("map-touch").click();
    assert.equal(await byId("map-touch").getAttribute("aria-pressed"), "true");
    const halo = byId("map-touch").locator("svg circle").first();
    await page.waitForTimeout(360);
    assert.ok(Number(await halo.evaluate(node => getComputedStyle(node).opacity)) > 0);
    await select("atlas");
    await keep.click();
    assert.equal(await keep.getAttribute("aria-pressed"), "false");
    await byId("status-curious").click();
    await select("atlas"); // Reselect the current tab to return to its list.
    await byId("atlas-angling").getByRole("img", { name: "Curious" }).waitFor();
    await select("today");
    for (const width of [320, 1280]) {
      await page.setViewportSize({ width, height: 844 });
      await select("atlas");
      await select("today");
      const tab = await byId("tab-today").boundingBox();
      assert.ok(tab.x >= 0 && tab.y + tab.height <= 844);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await page.setViewportSize({ width: 480, height: 440 });
    // Use the host's own stylesheet and SVG output, including theme tokens.
    await page.evaluate(groups => {
      const sheet = document.createElement("div");
      sheet.style.cssText = "position:fixed;inset:0;box-sizing:border-box;z-index:99999;padding:16px;background:" + getComputedStyle(document.querySelector("main")).backgroundColor;
      sheet.style.color = getComputedStyle(document.querySelector("main")).color;
      for (const [name, drawings] of groups) {
        const row = document.createElement("div");
        row.style.cssText = "display:flex;align-items:center;gap:8px;height:68px";
        const label = document.createElement("span");
        label.style.cssText = "width:110px;flex:none;font:italic bold 17px Georgia";
        label.textContent = name;
        row.append(label);
        for (const svg of drawings) row.insertAdjacentHTML("beforeend", svg);
        sheet.append(row);
      }
      document.body.append(sheet);
    }, groups);
    await capture("sheet");
    await page.close();
    console.log(`${colorScheme}, ${reducedMotion} passed`);
  }
} finally {
  await browser.close();
}
