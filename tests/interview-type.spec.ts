import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { TutorialPage } from '../pages/TutorialPage';

// Manual cases TC-010 to TC-013. The defect they cover is BUG-004:
// "Interview Type field accepts invalid input values".
test.describe('Interview Type validation', () => {
  let tutorial: TutorialPage;

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.signIn();
    tutorial = new TutorialPage(page);
    await tutorial.open();
    await tutorial.goToInterviewTypeStep();
  });

  test('TC-010 a valid job title is accepted and the flow continues', async ({ page }) => {
    await tutorial.interviewTypeField.fill('Software Tester');
    await tutorial.clickNext();

    await expect(page.getByRole('heading', { name: 'Microphone access' })).toBeVisible();
    await expect(tutorial.interviewTypeError).toBeHidden();
  });

  test('TC-011 a numeric-only value is rejected', async () => {
    await tutorial.interviewTypeField.fill('123456');
    await tutorial.clickNext();

    await expect(tutorial.interviewTypeError).toBeVisible();
    await expect(tutorial.stepCounter).toHaveText('Step 3 of 4');
  });

  test('TC-012 a special-character-only value is rejected', async () => {
    await tutorial.interviewTypeField.fill('@@@@@@');
    await tutorial.clickNext();

    await expect(tutorial.interviewTypeError).toBeVisible();
    await expect(tutorial.stepCounter).toHaveText('Step 3 of 4');
  });

  test('TC-013 the field cannot be left empty', async () => {
    await tutorial.clickNext();

    await expect(tutorial.interviewTypeError).toHaveText('Interview Type is required.');
    await expect(tutorial.stepCounter).toHaveText('Step 3 of 4');
  });
});
