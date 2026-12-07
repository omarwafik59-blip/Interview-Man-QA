import { type Locator, type Page } from '@playwright/test';

/**
 * The tutorial: four steps on one page, shown one at a time.
 * Step 3 is the Interview Type field, step 4 is the microphone step.
 */
export class TutorialPage {
  readonly stepCounter: Locator;
  readonly interviewTypeField: Locator;
  readonly interviewTypeError: Locator;
  readonly allowButton: Locator;
  readonly microphoneStatus: Locator;
  readonly microphoneError: Locator;

  constructor(private readonly page: Page) {
    this.stepCounter = page.getByTestId('step-counter');
    this.interviewTypeField = page.getByLabel('Interview Type');
    this.interviewTypeError = page.locator('#interview-type-error');
    this.allowButton = page.getByRole('button', { name: 'Allow' });
    this.microphoneStatus = page.getByTestId('microphone-status');
    this.microphoneError = page.locator('#microphone-error');
  }

  async open() {
    await this.page.goto('/tutorial.html');
  }

  /** The Next button of the step that is currently on screen. */
  private get nextButton(): Locator {
    return this.page.locator('.step:not([hidden])').getByRole('button', { name: 'Next' });
  }

  async clickNext() {
    await this.nextButton.click();
  }

  /** Clicks Next until the Interview Type step (step 3) is showing. */
  async goToInterviewTypeStep() {
    while (!(await this.interviewTypeField.isVisible())) {
      await this.clickNext();
    }
  }

  /** Clicks Next until the microphone step (step 4) is showing. */
  async goToMicrophoneStep() {
    await this.goToInterviewTypeStep();
    await this.interviewTypeField.fill('Software Tester');
    await this.clickNext();
  }
}
