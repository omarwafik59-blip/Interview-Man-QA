import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { TutorialPage } from '../pages/TutorialPage';

// Manual cases TC-014, TC-015, TC-016. The defect they cover is BUG-005:
// "Allow button on the microphone tutorial step does not perform any action".
test.describe('Microphone step of the tutorial', () => {
  let tutorial: TutorialPage;

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.signIn();
    tutorial = new TutorialPage(page);
    await tutorial.open();
  });

  test('TC-014 the tutorial advances step by step to the microphone step', async ({ page }) => {
    await expect(tutorial.stepCounter).toHaveText('Step 1 of 4');
    await tutorial.clickNext();
    await expect(tutorial.stepCounter).toHaveText('Step 2 of 4');
    await tutorial.clickNext();
    await expect(tutorial.stepCounter).toHaveText('Step 3 of 4');
    await tutorial.interviewTypeField.fill('Software Tester');
    await tutorial.clickNext();

    await expect(tutorial.stepCounter).toHaveText('Step 4 of 4');
    await expect(page.getByRole('heading', { name: 'Microphone access' })).toBeVisible();
  });

  test.describe('when the browser allows the microphone', () => {
    test.use({ permissions: ['microphone'] });

    test('TC-015 Allow asks the browser for permission and shows the result', async () => {
      await tutorial.goToMicrophoneStep();

      await expect(tutorial.microphoneStatus).toHaveText('Not requested');
      await tutorial.allowButton.click();

      await expect(tutorial.microphoneStatus).toHaveText('Microphone access granted');
    });
  });

  test.describe('when the browser does not allow the microphone', () => {
    test.use({ permissions: [] });

    test('TC-016 the flow does not continue without microphone access', async () => {
      await tutorial.goToMicrophoneStep();

      await tutorial.clickNext();

      await expect(tutorial.microphoneError).toHaveText(
        'Microphone access is required before you can continue.',
      );
      await expect(tutorial.stepCounter).toHaveText('Step 4 of 4');
    });
  });
});
