import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProfilePage } from '../pages/ProfilePage';

// Manual cases TC-017 to TC-020. The defect they cover is BUG-006:
// "Profile sections allow creation of empty entries without validation".
test.describe('Profile entries in Settings', () => {
  let profile: ProfilePage;

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.signIn();
    profile = new ProfilePage(page);
    await profile.open();
  });

  test('TC-017 a project entry with all fields filled is saved', async () => {
    await profile.openEntryForm('projects');
    await profile.addEntry('projects', ['Interview Man QA portfolio', 'Manual test cases and defect reports', 'https://example.com/repo']);

    await expect(profile.entries('projects')).toHaveCount(1);
    await expect(profile.entries('projects').first()).toHaveText('Interview Man QA portfolio');
    await expect(profile.validationError('projects')).toBeHidden();
  });

  test('TC-018 an empty project entry is rejected', async () => {
    await profile.addEmptyEntry('projects');

    await expect(profile.validationError('projects')).toBeVisible();
    await expect(profile.entries('projects')).toHaveCount(0);
  });

  test('TC-019 an empty education entry is rejected', async () => {
    await profile.addEmptyEntry('education');

    await expect(profile.validationError('education')).toBeVisible();
    await expect(profile.entries('education')).toHaveCount(0);
  });

  test('TC-020 an empty work experience entry is rejected', async () => {
    await profile.addEmptyEntry('work');

    await expect(profile.validationError('work')).toBeVisible();
    await expect(profile.entries('work')).toHaveCount(0);
  });
});
