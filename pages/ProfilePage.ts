import { type Locator, type Page } from '@playwright/test';

export type ProfileSection = 'projects' | 'education' | 'work';

/**
 * Settings > Personal Info. The three sections (Projects, Education, Work Experience)
 * all work the same way: an add button, a form, and an Add button.
 */
export class ProfilePage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/settings.html');
  }

  section(name: ProfileSection): Locator {
    return this.page.getByTestId(`section-${name}`);
  }

  form(name: ProfileSection): Locator {
    return this.section(name).locator('form');
  }

  entries(name: ProfileSection): Locator {
    return this.page.getByTestId(`${name}-list`).getByRole('listitem');
  }

  validationError(name: ProfileSection): Locator {
    return this.section(name).locator('.error');
  }

  /** Clicks "Add one more ..." to open the empty form. */
  async openEntryForm(name: ProfileSection) {
    await this.section(name).getByRole('button', { name: /^Add one more/ }).click();
  }

  /** Fills the form fields in order, then clicks Add. */
  async addEntry(name: ProfileSection, values: string[]) {
    const inputs = this.form(name).locator('input');
    for (let index = 0; index < values.length; index += 1) {
      await inputs.nth(index).fill(values[index]);
    }
    await this.form(name).getByRole('button', { name: 'Add', exact: true }).click();
  }

  /** Opens the form and clicks Add without typing anything. */
  async addEmptyEntry(name: ProfileSection) {
    await this.openEntryForm(name);
    await this.form(name).getByRole('button', { name: 'Add', exact: true }).click();
  }
}
