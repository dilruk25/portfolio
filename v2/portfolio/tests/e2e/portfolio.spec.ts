import { expect, test } from "@playwright/test";

test.describe("Portfolio UI integration", () => {
  test("renders all 8 portfolio sections and verified content", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("link", { name: "d8l25 home" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "DILRUK JAYASINGHE" })).toBeVisible();
    await expect(page.getByText("Full-stack curious")).toBeVisible();

    await expect(page.locator("#workspace")).toBeVisible();
    await expect(page.locator("#progression")).toBeVisible();
    await expect(page.locator("#skills")).toBeVisible();
    await expect(page.locator("#experience")).toBeVisible();
    await expect(page.locator("#education")).toBeVisible();
    await expect(page.locator("#projects")).toBeVisible();
    await expect(page.locator("#contact")).toBeVisible();

    await expect(page.getByText("Circles.Life").first()).toBeVisible();
    await expect(page.getByText("Informatics Institute of Technology (IIT)")).toBeVisible();
    await expect(page.getByText("Mahinda College")).toBeVisible();

    for (const label of ["GitHub", "LinkedIn", "Email", "LeetCode", "Stack Overflow"]) {
      await expect(
        page.locator("#contact").getByRole("link", { name: new RegExp(label) })
      ).toBeVisible();
    }
    await expect(page.getByText("Let's build something meaningful.")).toBeVisible();
  });

  test("toggles Catppuccin Latte and Mocha themes and persists across reload", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Use Latte theme" }).click();
    await expect(page.locator("html")).not.toHaveClass(/dark/);
    const latteBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(latteBg).toBe("rgb(239, 241, 245)");

    await page.reload();
    await expect(page.locator("html")).not.toHaveClass(/dark/);

    await page.getByRole("button", { name: "Use Mocha theme" }).click();
    await expect(page.locator("html")).toHaveClass(/dark/);
    const mochaBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(mochaBg).toBe("rgb(30, 30, 46)");

    await page.reload();
    await expect(page.locator("html")).toHaveClass(/dark/);
  });

  test("opens interactive terminal from hero monitor and runs allowlisted commands", async ({
    page,
  }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Open interactive workspace terminal" }).click();

    const dialog = page.getByRole("dialog", {
      name: "Interactive developer workspace terminal",
    });
    await expect(dialog).toBeVisible();

    const input = page.locator("#workspace-terminal-input");
    await input.fill("mu");
    await input.press("Tab");
    await expect(input).toHaveValue("music");
    await input.press("Enter");

    await expect(dialog.getByText("Now vibing to: EDM / Dance / Trance / Pop")).toBeVisible();

    await input.fill("secret");
    await input.press("Enter");
    await expect(dialog.getByText("// Hidden workspace note")).toBeVisible();

    // Verify ArrowUp recalls previous command history.
    await input.press("ArrowUp");
    await expect(input).toHaveValue("secret");

    await input.fill("rm -rf /");
    await input.press("Enter");
    await expect(dialog.getByText(/Safe allowlist only/)).toBeVisible();

    await dialog.getByRole("button", { name: "education", exact: true }).click();
    await expect(dialog.getByText(/Mahinda College/)).toBeVisible();

    await dialog.getByRole("button", { name: "clear", exact: true }).click();
    await expect(dialog.getByText("// Hidden workspace note")).not.toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
  });

  test("interacts with SkillTree nodes, filters, and jumps from SkillCards", async ({ page }) => {
    await page.goto("/");

    const inspector = page.getByRole("complementary", {
      name: "Selected technology details",
    });
    await expect(inspector.getByRole("heading", { name: "Java" })).toBeVisible();

    const dimmedOpacityValues = await page
      .locator('#progression button[aria-pressed="false"]')
      .evaluateAll((buttons) => buttons.map((b) => getComputedStyle(b).opacity));
    expect(dimmedOpacityValues.length).toBeGreaterThan(0);
    expect(dimmedOpacityValues.every((value) => value === "1")).toBe(true);

    await page.getByRole("tab", { name: "AI & ML" }).click();
    await expect(inspector.getByRole("heading", { name: "Python" })).toBeVisible();

    await page
      .locator("#progression")
      .getByRole("button", { name: /Jupyter Notebook/ })
      .first()
      .click();
    await expect(inspector.getByRole("heading", { name: "Jupyter Notebook" })).toBeVisible();

    // Jump via connected technology pill inside SkillTimeline inspector.
    await inspector.getByRole("button", { name: "Reinforcement Learning", exact: true }).click();
    await expect(inspector.getByRole("heading", { name: "Reinforcement Learning" })).toBeVisible();

    // Jump from SkillCards back into SkillTree.
    await page.getByRole("tab", { name: "All Paths" }).click();
    const databasesCard = page
      .locator("#skills article")
      .filter({ hasText: "Databases & Caching" });
    await databasesCard.getByRole("link", { name: /Explore in skill progression/ }).click();

    await expect(page.getByRole("tab", { name: "Databases" })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    await expect(inspector.getByRole("heading", { name: "MySQL" })).toBeVisible();
  });

  test("filters projects by scope and toggles highlights", async ({ page }) => {
    await page.goto("/");

    const projectsSection = page.locator("#projects");
    await projectsSection.getByRole("button", { name: "Personal", exact: true }).click();

    await expect(projectsSection.getByRole("heading", { name: "CommunityCare" })).toBeVisible();
    await expect(projectsSection.getByRole("heading", { name: "Occacia" })).not.toBeVisible();

    const communityCard = projectsSection.locator("article").filter({ hasText: "CommunityCare" });
    const toggle = communityCard.getByRole("button", { name: "Highlights" });
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(communityCard.getByText(/shipped the app in one day/i)).toBeVisible();

    await projectsSection.getByRole("button", { name: "All", exact: true }).click();
    await expect(projectsSection.getByRole("heading", { name: "Occacia" })).toBeVisible();

    const githubLinkNames = await projectsSection
      .locator('a[href*="github.com"]')
      .evaluateAll((links) =>
        links.map((a) => a.getAttribute("aria-label") ?? a.textContent?.trim())
      );
    expect(githubLinkNames.length).toBeGreaterThan(1);
    expect(new Set(githubLinkNames).size).toBe(githubLinkNames.length);
  });

  test("shows shaking slash cursor only on fine-pointer desktop without reduced motion", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "SlashCursor disables on touch/mobile pointers");

    await page.goto("/");
    const cursor = page.getByTestId("slash-cursor");
    const trail = page.getByTestId("slash-cursor-trail");
    await expect(cursor).toBeAttached();
    await expect(trail).toHaveAttribute("aria-hidden", "true");

    const terminalBtn = page.getByRole("button", { name: "Enter Terminal" });
    const box = await terminalBtn.boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 6 });
      await expect(cursor.locator("span")).toHaveClass(/animate-slash-shake/);
      await expect(trail).toHaveCSS("opacity", "1");
    }

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.reload();
    await expect(page.getByTestId("slash-cursor")).toHaveCount(0);
    await expect(page.getByTestId("slash-cursor-trail")).toHaveCount(0);
  });

  test("maintains zero horizontal overflow at 320px, zero top gap on tall 338x1180, and supports mobile drawer", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "320px mobile-only layout and drawer test");

    await page.setViewportSize({ width: 338, height: 1180 });
    await page.goto("/");

    const gap = await page.evaluate(() => {
      const header = document.querySelector("header");
      const heroImg = document.querySelector("#workspace img");
      if (!header || !heroImg) return 999;
      return heroImg.getBoundingClientRect().top - header.getBoundingClientRect().bottom;
    });
    expect(gap).toBeLessThanOrEqual(2);

    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto("/");

    const scrollMetrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(scrollMetrics.scrollWidth).toBeLessThanOrEqual(scrollMetrics.innerWidth);

    const menuBtn = page.getByRole("button", { name: "Open navigation menu" });
    await menuBtn.click();
    await expect(page.getByRole("button", { name: "Close navigation menu" })).toHaveAttribute(
      "aria-expanded",
      "true"
    );
    await page.getByRole("link", { name: "Projects" }).click();
    await expect(page.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute(
      "aria-expanded",
      "false"
    );

    // Open terminal on 320px and verify no horizontal overflow inside dialog.
    await page.getByRole("button", { name: "Open interactive terminal" }).click();
    const dialog = page.getByRole("dialog", {
      name: "Interactive developer workspace terminal",
    });
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "projects", exact: true }).click();

    const dialogMetrics = await dialog.evaluate((el) => ({
      scrollWidth: el.scrollWidth,
      clientWidth: el.clientWidth,
    }));
    expect(dialogMetrics.scrollWidth).toBeLessThanOrEqual(dialogMetrics.clientWidth);
  });

  test("maintains zero overflow, zero top gap, and clear monitor across all 7 resolutions", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Run 7-resolution matrix once under desktop project");

    const viewports = [
      { width: 320, height: 568 },
      { width: 375, height: 667 },
      { width: 425, height: 812 },
      { width: 768, height: 1024 },
      { width: 1024, height: 768 },
      { width: 1440, height: 900 },
      { width: 1920, height: 920 },
      { width: 2560, height: 1080 },
      { width: 2560, height: 1440 },
    ];

    await page.goto("/");
    await page.getByRole("button", { name: "Use Latte theme" }).click();

    for (const vp of viewports) {
      await page.setViewportSize(vp);
      const metrics = await page.evaluate(() => {
        const header = document.querySelector("header")?.getBoundingClientRect();
        const ws = document.querySelector("#workspace")?.getBoundingClientRect();
        const img = document.querySelector("#workspace img")?.getBoundingClientRect();
        const heroText = document
          .querySelector("#workspace h1")
          ?.parentElement?.parentElement?.getBoundingClientRect();
        const monitor = document
          .querySelector('#workspace button[aria-label="Open interactive workspace terminal"]')
          ?.getBoundingClientRect();
        const scrollCue = document
          .querySelector('#workspace > div:last-child a[href$="#progression"]')
          ?.getBoundingClientRect();

        return {
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          imgWidth: img ? Math.round(img.width) : 0,
          headerBottom: header ? Math.round(header.bottom) : 0,
          topGap: header && ws ? Math.round(ws.top - header.bottom) : 999,
          scrollCueBottom: scrollCue ? Math.round(scrollCue.bottom) : 9999,
          heroTextRight: heroText ? Math.round(heroText.right) : 0,
          monitorLeft: monitor ? Math.round(monitor.left) : 0,
          monitorTop: monitor ? Math.round(monitor.top) : 0,
          monitorBottom: monitor ? Math.round(monitor.bottom) : 9999,
        };
      });

      expect(metrics.scrollWidth, `${vp.width}x${vp.height} overflow`).toBeLessThanOrEqual(
        metrics.innerWidth
      );
      expect(metrics.imgWidth, `${vp.width}x${vp.height} hero image not full width`).toBe(
        metrics.innerWidth
      );
      expect(metrics.topGap, `${vp.width}x${vp.height} top gap`).toBeLessThanOrEqual(2);
      expect(
        metrics.scrollCueBottom,
        `${vp.width}x${vp.height} scroll cue below fold`
      ).toBeLessThanOrEqual(vp.height);

      if (vp.width >= 1024) {
        expect(
          metrics.heroTextRight,
          `${vp.width}x${vp.height} hero text overlaps Latte monitor`
        ).toBeLessThan(metrics.monitorLeft);
        expect(
          metrics.monitorTop,
          `${vp.width}x${vp.height} monitor clipped at top`
        ).toBeGreaterThanOrEqual(metrics.headerBottom);
        expect(
          metrics.monitorBottom,
          `${vp.width}x${vp.height} monitor clipped at bottom`
        ).toBeLessThanOrEqual(vp.height);
      }
    }
  });

  test("navigates via desktop navbar links and footer back-to-top link without stacking hashes", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Desktop navbar is hidden below lg breakpoint");

    await page.goto("/#workspace");
    const nav = page.getByRole("navigation", { name: "Primary navigation" });

    await nav.getByRole("link", { name: "d8l25 home" }).click();
    await expect(page).toHaveURL(/\/#workspace$/);

    await nav.getByRole("link", { name: "Skills" }).click();
    await expect(page).toHaveURL(/\/#skills$/);

    await nav.getByRole("link", { name: "Workspace" }).click();
    await expect(page).toHaveURL(/\/#workspace$/);

    await page.getByRole("contentinfo").getByRole("link", { name: "Back to workspace" }).click();
    await expect(page).toHaveURL(/\/#workspace$/);
  });

  test("exposes SEO metadata, Person JSON-LD, robots.txt, and sitemap.xml", async ({
    page,
    request,
  }) => {
    await page.goto("/");

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://dilruk25.github.io/portfolio/"
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      "https://dilruk25.github.io/portfolio/images/workspace-mocha.jpg"
    );

    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
    expect(jsonLd).toContain('"Dilruk Jayasinghe"');
    expect(jsonLd).toContain('"@type":"Person"');

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    expect(await robotsRes.text()).toContain("https://dilruk25.github.io/portfolio/sitemap.xml");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    expect(await sitemapRes.text()).toContain("https://dilruk25.github.io/portfolio/");

    const llmsRes = await request.get("/llms.txt");
    expect(llmsRes.status()).toBe(200);
    expect(await llmsRes.text()).toContain("# Dilruk Jayasinghe");

    const gscRes = await request.get("/google816eac7463b1b24e.html");
    expect(gscRes.status()).toBe(200);
    expect(await gscRes.text()).toBe("google-site-verification: google816eac7463b1b24e.html");

    const heroLoadingModes = await page
      .locator("#workspace img")
      .evaluateAll((imgs) => imgs.map((img) => (img as HTMLImageElement).loading));
    expect(heroLoadingModes.length).toBe(2);
    expect(heroLoadingModes.every((mode) => mode === "eager")).toBe(true);
  });

  test("opens interactive terminal from navbar on non-home routes", async ({ page }) => {
    await page.goto("/404.html");
    await page.getByRole("button", { name: "Open interactive terminal" }).click();
    await expect(
      page.getByRole("dialog", { name: "Interactive developer workspace terminal" })
    ).toBeVisible();
  });

  test("redirects /projects route to /#projects", async ({ page }) => {
    await page.goto("/projects");
    await page.waitForURL(/#projects$/);
  });
});
