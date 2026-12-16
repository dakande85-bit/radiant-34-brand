import { chromium, webkit, devices } from "playwright";
import assert from "node:assert/strict";
import { unzipSync } from "fflate";
import { mkdirSync, readFileSync } from "node:fs";
mkdirSync("proof", { recursive: true });
const root = process.env.PREVIEW || "http://localhost:4173";
for (const mode of process.argv.slice(2)) {
  const mobile = mode !== "desktop";
  const browser = await (mode === "webkit" ? webkit : chromium).launch(
    mode === "webkit" ? {} : { args: ["--enable-unsafe-swiftshader"] },
  );
  try {
    const page = await browser.newPage(
      mobile
        ? { ...devices["iPhone 13"], deviceScaleFactor: 1 }
        : { viewport: { width: 1360, height: 850 } },
    );
    page.setDefaultTimeout(45000);
    const errors = [];
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("request", (r) => {
      if (/shopify|gelato|paypal/i.test(r.url())) errors.push(r.url());
    });
    if (mode === "fallback")
      await page.addInitScript(() => {
        HTMLCanvasElement.prototype.getContext = () => null;
      });
    await page.goto(root);
    await page.locator("h1").waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.locator("canvas, .still img").first().waitFor();
    await page.waitForTimeout(3000);
    const fit = async () =>
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "overflow " + page.url(),
      );
    await fit();
    await page.screenshot({ path: "proof/" + mode + ".png" });
    if (mode === "fallback")
      assert.equal(await page.locator("canvas").count(), 0);
    if (mode === "desktop") {
      await page.locator("canvas").waitFor();
      await page.waitForTimeout(1000);
      await page.screenshot({ path: "proof/desktop.png" });
      await page.getByText("Watch it print").click();
      await page.waitForTimeout(1200);
      await page.getByText("Pause", { exact: true }).click();
      assert((await page.locator("[type=range]").inputValue()) > 0);
      await page.locator("[type=range]").fill("130");
      await page.screenshot({ path: "proof/layers.png" });
    }
    assert.equal(await page.locator("article").count(), 12);
    await page.locator(".filters").getByText("Faith").click();
    assert.equal(await page.locator("article").count(), 2);
    await page.locator("article button").first().click();
    await page.locator(".saved").click();
    await page.waitForURL("**/saved", { waitUntil: "networkidle" });
    await page.locator("article a").first().click();
    await page.waitForURL("**/piece/psalm", { waitUntil: "networkidle" });
    await page.getByText("Personalise this piece").click();
    assert.equal(await page.locator("select").inputValue(), "psalm");
    await page.locator("input").first().fill("Ivory");
    await page.locator("input").nth(1).fill("Test name");
    await page.locator("[type=file]").setInputFiles("proof/" + mode + ".png");
    await fit();
    const [d] = await Promise.all([
      page.waitForEvent("download"),
      page.getByText("Download brief").click(),
    ]);
    const files = unzipSync(readFileSync(await d.path()));
    assert(
      files["reference.png"] &&
        new TextDecoder().decode(files["brief.txt"]).includes("Test name"),
    );
    if (mobile) await page.locator(".mobile").click();
    await page.locator('nav a[href="/shop"]').click();
    await page.locator("article").first().waitFor();
    await fit();
    const covers = page.locator("article .art img");
    assert.equal(await covers.count(), 10);
    for (const id of ["coffee", "tree", "sack"]) {
      const cover = page.locator('article a[href="/piece/' + id + '"] img');
      assert.equal(
        await cover.getAttribute("src"),
        "/products/" + id + "-01.jpg",
      );
    }
    for (const img of await covers.all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate((el) => el.decode());
      assert.equal(
        await img.evaluate((el) => getComputedStyle(el).objectFit),
        "contain",
      );
    }
    await page.screenshot({
      path: "proof/shop-" + mode + ".png",
      fullPage: true,
    });
    await page.locator('a[href="/piece/cat"]').click();
    const thumbs = page.locator(".gallery button");
    await thumbs.first().waitFor();
    assert.equal(await thumbs.count(), 4);
    for (let i = 0; i < 4; i++) {
      await thumbs.nth(i).click();
      const photo = page.locator(".art img");
      await photo.evaluate((el) => el.decode());
      assert.equal(
        await photo.getAttribute("src"),
        "/products/cat-0" + (i + 1) + ".jpg",
      );
    }
    await fit();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.locator("header .logo").click();
    await page.locator(".still img").evaluate((el) => el.decode());
    assert.equal(await page.locator("canvas").count(), 0);
    assert.deepEqual(errors, []);
    console.log(mode, "passed");
  } finally {
    await browser.close();
  }
}
