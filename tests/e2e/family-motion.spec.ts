import { expect, test, type Page } from '@playwright/test'

// The family logo shiver (docs/design/motion.md): one random logo at a time,
// only on screen, only while the press runs, never under reduced motion.
// The page clock is installed, so time is moved on instead of waited for.

const pages = [
  { path: '/', stop: 'Stop the press' },
  { path: '/cs/', stop: 'Zastavit tisk' },
]

/** Longest gap between two shivers (1.6 to 3.2 s), with a margin. */
const gap = 3500

const shivering = (page: Page) => page.locator('#family .logo.shiver')

const scrollToFamily = (page: Page) =>
  page.evaluate(() =>
    document
      .querySelector('#family .tools')!
      .scrollIntoView({ behavior: 'instant', block: 'center' }),
  )

for (const { path, stop } of pages) {
  test.describe(`family motion ${path}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.clock.install()
    })

    test('one logo shivers at a time, and a different one next', async ({
      page,
    }) => {
      await page.goto(path)
      await scrollToFamily(page)
      const seen: number[] = []
      for (let round = 0; round < 3; round += 1) {
        // Step the clock until the next shiver starts, so two never start
        // inside one step (the animation itself runs in real time).
        for (let step = 0; step < gap / 100; step += 1) {
          await page.clock.runFor(100)
          if ((await shivering(page).count()) > 0) break
        }
        await expect(shivering(page)).toHaveCount(1)
        seen.push(
          await shivering(page).evaluate((logo) =>
            [...logo.closest('ol')!.children].indexOf(logo.closest('li')!),
          ),
        )
        // The class comes off when the run ends.
        await expect(shivering(page)).toHaveCount(0)
      }
      expect(seen[1]).not.toBe(seen[0])
      expect(seen[2]).not.toBe(seen[1])
    })

    test('no logo shivers while the section is off-screen', async ({
      page,
    }) => {
      await page.goto(path)
      await page.clock.runFor(gap * 2)
      await expect(shivering(page)).toHaveCount(0)
    })

    test('stopping the press stops the shiver', async ({ page }) => {
      await page.goto(path)
      await page.getByRole('button', { name: stop }).click()
      await scrollToFamily(page)
      await page.clock.runFor(gap * 2)
      await expect(shivering(page)).toHaveCount(0)
    })

    test.describe('with reduced motion', () => {
      test.use({ reducedMotion: 'reduce' })

      test('the logos stay still', async ({ page }) => {
        await page.goto(path)
        await scrollToFamily(page)
        await page.clock.runFor(gap * 2)
        await expect(shivering(page)).toHaveCount(0)
      })
    })
  })
}
