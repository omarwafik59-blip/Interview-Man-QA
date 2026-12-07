import { expect, test } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';

// Manual cases TC-007, TC-008, TC-009. The defect they cover is BUG-003:
// "Page layout does not resize correctly after the browser window is restored".
test.describe('Page layout when the browser window is resized', () => {
  let dashboard: DashboardPage;

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.signIn();
    dashboard = new DashboardPage(page);
  });

  test('TC-007 the app uses the full window width at normal size', async () => {
    await dashboard.resizeWindow(1920, 1080);

    // "Fills the available width without large empty margins":
    // the page container should take up almost the whole window.
    const shell = await dashboard.shell.boundingBox();
    expect(shell).not.toBeNull();
    expect(shell!.width).toBeGreaterThan(1920 * 0.9);

    expect(await dashboard.contentIsWiderThanWindow()).toBe(false);
  });

  test('TC-008 the layout reflows when the window is made smaller', async ({ page }) => {
    await dashboard.resizeWindow(800, 900);

    // Nothing is cut off: the page is not wider than the window.
    expect(await dashboard.contentIsWiderThanWindow()).toBe(false);

    // Every card sits inside the window, so nothing overlaps the edge.
    for (const card of await dashboard.cardPositions()) {
      expect(card.left).toBeGreaterThanOrEqual(0);
      expect(card.right).toBeLessThanOrEqual(800 + 1);
    }
    await expect(page.getByRole('heading', { name: 'Start an interview' })).toBeVisible();
  });

  test('TC-009 the layout expands back after the window is restored', async () => {
    await dashboard.resizeWindow(800, 900);
    await dashboard.resizeWindow(1920, 1080);

    const shell = await dashboard.shell.boundingBox();
    expect(shell).not.toBeNull();
    expect(shell!.width).toBeGreaterThan(1920 * 0.9);
    expect(await dashboard.contentIsWiderThanWindow()).toBe(false);
  });
});
