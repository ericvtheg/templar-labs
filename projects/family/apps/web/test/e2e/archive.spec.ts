import { expect, type Locator, type Page, test } from "@playwright/test";
import { ids } from "../../src/archive.ts";

async function fits(page: Page) {
  expect(
    await page.evaluate(() =>
      [document.documentElement, ...document.querySelectorAll("dialog")].every(
        (el) => el.scrollWidth <= el.clientWidth + 1,
      ),
    ),
  ).toBe(true);
}
async function imagesLoad(page: Page) {
  const broken = await page.evaluate(async () => {
    const images = Array.from(document.images);
    await Promise.all(
      images.map(async (img) => {
        img.loading = "eager";
        try {
          await img.decode();
        } catch {
          return;
        }
      }),
    );
    return images.filter((img) => img.naturalWidth === 0).map((img) => img.src);
  });
  expect(broken).toEqual([]);
}

test("Explore the possible line, follow a parent and enlarge the original evidence", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByText("Possible paternal grandparents", { exact: false })).toBeVisible();
  await fits(page);
  await page.getByRole("button", { name: "How they connect" }).click();
  await expect(page.getByRole("heading", { name: "How these families connect" })).toBeInViewport();
  await page.getByRole("link", { name: /Manuel R. Ventor/ }).click();
  const panel = page.getByRole("dialog");
  await expect(panel).toHaveAccessibleName("Manuel R. Ventor");
  await expect(panel.getByText(/Narcotics Bureau/)).toBeVisible();
  await panel.getByRole("link", { name: /Joseph Ventor Parent/ }).click();
  await expect(panel).toHaveAccessibleName("Joseph Ventor");
  await panel.getByRole("link", { name: /Enlarge Two answers/ }).click();
  await expect(panel.getByText(/Father — Portugal/)).toBeVisible();
  await expect(panel.getByRole("link", { name: /Ventor household/ })).toHaveAttribute(
    "href",
    /1950census.archives.gov.*0074/,
  );
  await panel.getByRole("button", { name: "Zoom in" }).click();
  await expect(panel.getByText("150%")).toBeVisible();
  await fits(page);
  await imagesLoad(page);
  await page.keyboard.press("Escape");
  await expect(panel).toHaveAccessibleName("Joseph Ventor");
  await panel.getByRole("button", { name: "Back" }).click();
  await expect(panel).toHaveAccessibleName("Manuel R. Ventor");
  await panel.getByRole("button", { name: "Close" }).click();
  await expect(panel).toHaveCount(0);
});

test("Find Bengt, keep the query, open the portrait and share a direct link", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("link", { name: "Search the archive" }).click();
  const box = page.getByRole("searchbox");
  await box.fill("no_such_entry");
  await expect(page.getByRole("status")).toContainText("No public entry");
  await box.fill("Grastorp");
  const panel = page.getByRole("dialog");
  await panel.getByRole("link", { name: /Bengt Fasth/ }).click();
  await expect(panel.getByRole("heading", { name: "Bengt Fasth" })).toBeVisible();
  await panel.getByRole("button", { name: "Copy link" }).click();
  await expect(panel.getByText("Link copied")).toBeVisible();
  const link = await page.evaluate(() => navigator.clipboard.readText());
  expect(link).toBe(page.url());
  expect(link).toMatch(/#person\/bengt$/);
  await panel.getByRole("button", { name: "Back" }).click();
  await expect(box).toHaveValue("Grastorp");
  await page.goto(`${link.split("#")[0]}?visit=direct#person/bengt`);
  await panel.getByRole("button", { name: "Close" }).click();
  await expect(page).toHaveURL(/#tree$/);
  await fits(page);
  await page.getByRole("link", { name: /Enlarge Bengt/ }).click();
  const image = panel.getByRole("img", { name: /Bengt Fasth/ });
  await expect(image).toHaveAttribute("src", "/images/bengt.jpg");
  await imagesLoad(page);
  expect(
    await image.evaluate((el: HTMLImageElement) => [el.naturalWidth, el.naturalHeight]),
  ).toEqual([768, 1088]);
  await fits(page);
});

test("Bengt’s family transcription links each fact to the Swedish records in both editions", async ({
  page,
}) => {
  async function checkTranscription() {
    const profile = page.getByRole("article").filter({
      has: page.getByRole("heading", { name: "Bengt Fasth", exact: true }),
    });
    await expect(profile.getByText(/family’s July 2026 transcription/)).toBeVisible();
    await expect(profile.getByText(/awaits a second reading/)).toBeVisible();
    const records = {
      "Bengt Helmer Villy Fast": "00078199_00043",
      "8 February 1937": "00078199_00043",
      "Vänersborg, Sweden": "00078199_00043",
      "the household on page 250": "00078199_00258",
      "Johan Algot Fast": "A0030684_00447",
      "Svea Katarina Stockman": "00086492_00038",
    };
    await Promise.all(
      Object.entries(records).map(async ([name, image]) => {
        const link = profile.getByRole("link", { name, exact: true });
        await expect(link).toBeVisible();
        await expect(link).toHaveAttribute(
          "href",
          `https://sok.riksarkivet.se/bildvisning/${image}`,
        );
      }),
    );
    await fits(page);
  }
  await page.goto("/#person/bengt");
  await expect(page.getByRole("dialog")).toHaveAccessibleName("Bengt Fasth");
  await checkTranscription();
  await page.goto("/?edition=print");
  await expect(page.locator(".edition")).toBeVisible();
  await checkTranscription();
});

test("Follow Bengt’s family to Bastorp and back through the household records", async ({
  page,
}) => {
  await page.goto("/#fasth");
  await expect(page.getByRole("heading", { name: "Eric Ventor" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Manuel R. Ventor/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Matilda Teresia Stockman/ })).toBeVisible();
  await fits(page);
  await page.getByRole("link", { name: /Bengt Fasth Eric/ }).click();
  const panel = page.getByRole("dialog");
  async function followParent(name: string) {
    await panel.getByRole("link", { name: `${name} Parent` }).click();
    await expect(panel).toHaveAccessibleName(name);
    await fits(page);
  }
  await followParent("Svea Katarina Stockman");
  await followParent("Gustaf Alfred Stockman");
  await followParent("Anders Larsson Stockman");
  await expect(panel.getByRole("link", { name: /soldier’s cottage/ })).toHaveAttribute(
    "href",
    /A0022822_00072$/,
  );
  await page.goto("/?edition=print#svea");
  await page.locator("#svea").getByRole("link", { name: "Anna Malmqvist (parent)" }).click();
  await expect(page).toHaveURL(/#malmqvist$/);
  await expect(page.locator("#malmqvist h2")).toBeInViewport();
  await expect(page.locator("#malmqvist a[href$='A0030747_00349']")).toBeVisible();
});

test("Distinguish both Manuels and follow Joseph’s parents to the town reports", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Expand all" }).click();
  await page.getByRole("link", { name: "Manuel Ventor Joseph’s father · Portugal" }).click();
  const panel = page.getByRole("dialog");
  await expect(panel).toHaveAccessibleName("Manuel Ventor");
  await expect(panel.getByRole("link", { name: /Joseph Ventor at Naskatucket/ })).toHaveAttribute(
    "href",
    "https://fairhavencemeteries.org/grave/1393",
  );
  await panel.getByRole("link", { name: "Mary Sylvia Joseph’s mother" }).click();
  await expect(panel.getByRole("link", { name: /George Venter in/ })).toHaveAttribute(
    "href",
    /1907fair.pdf#page=66$/,
  );
  await panel.getByRole("link", { name: "Joseph Ventor Child" }).click();
  await expect(panel.getByRole("link", { name: "Manuel R. Ventor Child" })).toBeVisible();
  await expect(panel.getByRole("link", { name: "Manuel Ventor Parent" })).toBeVisible();
  await expect(panel.getByRole("link", { name: "Mary Sylvia Parent" })).toBeVisible();
  await fits(page);
});

test("Read the story, see both households and browse every archival image", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await page.getByRole("button", { name: "Next photograph" }).click();
  await page.getByRole("link", { name: /Stockholm, Sweden/ }).click();
  const panel = page.getByRole("dialog");
  await expect(panel.getByRole("link", { name: /Library of Congress/ })).toHaveAttribute(
    "href",
    /loc.gov/,
  );
  await page.keyboard.press("Escape");
  await page.getByRole("link", { name: "List view" }).click();
  await expect(page.getByRole("link", { name: /Carole Ventor Machado/ })).toBeVisible();
  await page.getByRole("link", { name: "Story", exact: true }).click();
  await expect(page.getByRole("heading", { name: "One day apart" })).toBeVisible();
  await expect(page.getByText(/Four daughters/i)).toBeVisible();
  await imagesLoad(page);
  await fits(page);
  await page.getByRole("link", { name: "Records", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Original records" })).toBeVisible();
  await imagesLoad(page);
  await fits(page);
  await page.getByRole("link", { name: /Enlarge Two forty-hour weeks/ }).click();
  await expect(panel.getByRole("link", { name: /Three generations/ })).toHaveAttribute(
    "href",
    /1950census.archives.gov.*0050/,
  );
  await panel.getByRole("button", { name: "Close" }).click();
  await page.getByRole("link", { name: "Printable edition" }).click();
  await expect(page.locator(".edition article")).toHaveCount(ids.length);
  await imagesLoad(page);
  await fits(page);
  expect(errors).toEqual([]);
});

async function center(item: Locator) {
  await expect(item).toBeVisible();
  return item.evaluate((el) => {
    const rect = el.getBoundingClientRect();
    return rect.left + rect.width / 2;
  });
}

test("One tree centers Eric between both lines and reaches every profile", async ({ page }) => {
  await page.goto("/#tree");
  const root = page.getByRole("heading", { name: "Eric Ventor" });
  const father = page.getByRole("heading", {
    name: /Father’s side.*Possible paternal grandparents/,
  });
  const mother = page.getByRole("heading", { name: /Mother’s side/ });
  const [x, left, right] = await Promise.all([center(root), center(father), center(mother)]);
  expect(Math.abs(x - (left + right) / 2)).toBeLessThan(2);
  expect(left).toBeLessThan(right);
  await page.getByRole("button", { name: "Expand all" }).click();
  const links = page.locator(".explore a.person-link");
  await expect(links).toHaveCount(ids.length);
  expect(
    (await links.evaluateAll((items) => items.map((item) => item.getAttribute("href")))).toSorted(),
  ).toEqual(ids.map((id) => `#person/${id}`).toSorted());
  await fits(page);
  await page.getByRole("button", { name: "Hide parents of Beata Andreasdotter Hazard" }).click();
  const andreas = page.getByRole("link", { name: /Andreas Eriksson Hazard/ });
  await expect(andreas).toHaveCount(0);
  await page.getByRole("button", { name: "Show parents of Beata Andreasdotter Hazard" }).click();
  await page.setViewportSize({ width: 320, height: 710 });
  await fits(page);
  await andreas.click();
  const panel = page.getByRole("dialog");
  await expect(panel.getByRole("link", { name: /Beata’s childhood home in Sal/ })).toHaveAttribute(
    "href",
    /00078229_00056$/,
  );
  await expect(panel.getByRole("link", { name: /The Hazard family on page 100/ })).toHaveAttribute(
    "href",
    /00078230_00101$/,
  );
  await fits(page);
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Collapse all" }).click();
  await expect(andreas).toHaveCount(0);
  await expect(page.getByRole("link", { name: /Bengt Fasth Eric/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Delphine Matusek/ })).toBeVisible();
});
