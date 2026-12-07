import { type Page } from '@playwright/test';

/**
 * The app home page. The layout tests (TC-007 to TC-009) work on this page.
 */
export class DashboardPage {
  readonly shell;
  readonly cards;

  constructor(private readonly page: Page) {
    this.shell = page.getByTestId('app-shell');
    this.cards = page.locator('[data-testid="main-content"] > .card');
  }

  async open() {
    await this.page.goto('/dashboard.html');
  }

  /** Sets the browser window size, the same thing a user does by dragging the window edge. */
  async resizeWindow(width: number, height: number) {
    await this.page.setViewportSize({ width, height });
  }

  /** True when the page is wider than the window, which means content is cut off. */
  async contentIsWiderThanWindow(): Promise<boolean> {
    return this.page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
  }

  /** Where each content card sits on the screen, in pixels. */
  async cardPositions() {
    return this.cards.evaluateAll((elements) =>
      elements.map((element) => {
        const rect = element.getBoundingClientRect();
        return { left: rect.left, right: rect.right, width: rect.width };
      }),
    );
  }
}
