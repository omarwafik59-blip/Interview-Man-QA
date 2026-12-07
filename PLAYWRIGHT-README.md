# Playwright tests for Interview Man

This folder turns 14 of my 20 manual test cases into automated Playwright tests.
It is the automation half of my QA portfolio. The manual half is the test case
sheet and the bug report in the main repository.

Run time for the whole suite: about 10 seconds.

---

## 1. What these tests run against (read this first)

**The tests do not run against the live Interview Man website.** They run against a
small practice app that is included in this folder, in `demo-app/`.

I built that practice app to behave the way my manual test cases say the app should
behave: the login screen, the tutorial with the Interview Type field and the
microphone step, and the Settings profile sections.

What that means, in plain words:

- The tests prove that the test code works, and that the flows in my test cases can
  be checked automatically. They pass, and they fail when the bug is put back.
- The tests do **not** prove anything about the live Interview Man site. I never ran
  them against it, and I did not copy its real page selectors, because the real app
  needs an account and I did not want to guess at its HTML.
- The address of the app is one setting (`BASE_URL`), so pointing the same tests at
  the real site is a small job. Section 7 explains how.

If someone asks "so this tests a fake app?", the honest answer is: it tests the
flows from my manual cases, on a stand-in I built, so the suite can run anywhere
without an account. Section 9 has that answer written out.

---

## 2. Which manual cases are automated

14 of the 20 cases in `InterviewMan_TestCases.xlsx`. Every one of them is a web case.

| Manual case | What it checks | Bug it covers | Test in this repo |
| --- | --- | --- | --- |
| TC-007 | App uses the full window width at normal size | BUG-003 | `tests/layout.spec.ts` |
| TC-008 | Layout reflows when the window is made smaller | BUG-003 | `tests/layout.spec.ts` |
| TC-009 | Layout expands back after the window is restored | BUG-003 | `tests/layout.spec.ts` |
| TC-010 | Interview Type accepts a valid job title | BUG-004 | `tests/interview-type.spec.ts` |
| TC-011 | Interview Type rejects a numeric-only value | BUG-004 | `tests/interview-type.spec.ts` |
| TC-012 | Interview Type rejects a special-character-only value | BUG-004 | `tests/interview-type.spec.ts` |
| TC-013 | Interview Type cannot be left empty | BUG-004 | `tests/interview-type.spec.ts` |
| TC-014 | Tutorial advances step by step to the microphone step | BUG-005 | `tests/microphone-step.spec.ts` |
| TC-015 | Allow on the microphone step requests permission | BUG-005 | `tests/microphone-step.spec.ts` |
| TC-016 | The flow does not continue without microphone access | BUG-005 | `tests/microphone-step.spec.ts` |
| TC-017 | A project entry with all fields filled is saved | BUG-006 | `tests/profile-validation.spec.ts` |
| TC-018 | An empty project entry is rejected | BUG-006 | `tests/profile-validation.spec.ts` |
| TC-019 | An empty education entry is rejected | BUG-006 | `tests/profile-validation.spec.ts` |
| TC-020 | An empty work experience entry is rejected | BUG-006 | `tests/profile-validation.spec.ts` |

---

## 3. What is not automated, and why

**TC-001 to TC-006 (six cases) are not automated.** They are iOS app cases on an
iPhone: the login screen in landscape, and the interview question while recording.
Playwright drives web browsers. It cannot drive a native iPhone app. The tool for
that would be Appium or XCUITest, which is a different skill and a different setup.
I did not fake it.

Three parts of the web cases still need a person, even though the case itself is
automated:

- **The microphone step on a real machine.** The automated TC-015 runs with a fake
  microphone. Real permission prompts, a real device and the browser's own popup
  still need a person in front of the screen.
- **The window resize cases on Windows.** TC-007 to TC-009 were run manually in
  Chrome on Windows 11. The automated version runs in Chromium on Linux, because
  that is what the GitHub Actions runner is. Same engine family, but a pass there
  does not replace a manual run on the real operating system.
- **Anything visual beyond layout.** The automated layout checks catch cut-off and
  overlapping content by measuring pixels. They do not judge whether a page looks
  right. That judgement stays with the tester.

---

## 4. How to run it

You need Node.js 18 or newer. Check with `node -v`. If it is missing, install the
LTS version from nodejs.org.

Then, in this folder:

```bash
npm install
npx playwright install chromium
npx playwright test
```

- `npm install` downloads Playwright into the folder. It does not touch the rest of
  your computer.
- `npx playwright install chromium` downloads the browser Playwright drives. It is
  about 130 MB, so it takes a minute the first time. You only do it once.
- `npx playwright test` runs all 14 tests and prints a pass or fail for each.

To see the report in your browser after a run:

```bash
npx playwright show-report
```

Shortcuts: `npm test` does the same as `npx playwright test`.

### If you are on Windows and something is not found

Use PowerShell or Command Prompt in the project folder. If `npx` is not recognised,
Node.js is not installed or not on the PATH. Reinstall Node.js and open a new
terminal.

To run the practice app by itself and click around in it:

```bash
npm run serve:demo
```

Then open http://127.0.0.1:4173 in a browser. Any email and password sign you in.

### To watch a test run in a real browser window

```bash
npx playwright test --headed
```

`npx playwright test --ui` opens a window where you can click through each test,
watch it step by step and see what the page looked like at each step.

---

## 5. What each test does, in plain English

### `tests/layout.spec.ts` (TC-007, TC-008, TC-009, bug BUG-003)

The bug was that the page layout did not come back properly after the browser
window was resized and restored. So the test does exactly that to the browser:

1. **TC-007** sets the window to 1920x1080 (a normal desktop size) and measures the
   page container. It must take up at least 90% of the window, so there are no big
   empty margins. It also checks the page is not wider than the window.
2. **TC-008** shrinks the window to 800 pixels wide and checks two things: the page
   is not wider than the window (nothing cut off on the right), and every content
   card sits inside the window.
3. **TC-009** shrinks the window and then puts it back to 1920, and checks the page
   grew back. This is the exact sequence that BUG-003 broke.

### `tests/interview-type.spec.ts` (TC-010 to TC-013, bug BUG-004)

The bug was that the Interview Type field accepted values that are not job titles.
Four tests, one per input:

1. **TC-010** types `Software Tester` and clicks Next. It must move to the
   microphone step, and no error may show.
2. **TC-011** types `123456` and clicks Next. An error must show, and the user must
   stay on step 3.
3. **TC-012** types `@@@@@@` and clicks Next. Same expectation.
4. **TC-013** leaves the field empty and clicks Next. The required-field message
   must show, and the user must stay on step 3.

### `tests/microphone-step.spec.ts` (TC-014 to TC-016, bug BUG-005)

The bug was that the Allow button on the microphone step did nothing at all.

1. **TC-014** walks the tutorial one step at a time and checks the step counter goes
   1, 2, 3, 4 and that the microphone heading appears.
2. **TC-015** runs with the browser permission already granted. Before clicking,
   the status must read "Not requested". After clicking Allow it must read
   "Microphone access granted". That is the check the bug would fail: with the bug,
   the status never changes.
3. **TC-016** runs with no microphone permission. Clicking Next must show the
   warning and leave the user on step 4, instead of letting them through.

### `tests/profile-validation.spec.ts` (TC-017 to TC-020, bug BUG-006)

The bug was that the profile sections saved empty entries.

1. **TC-017** fills the three project fields and clicks Add. The entry must appear
   in the list, and no error may show.
2. **TC-018** opens the project form and clicks Add with every field empty. An error
   must show and the list must stay empty.
3. **TC-019** does the same on Education.
4. **TC-020** does the same on Work Experience.

---

## 6. The files, one line each

```
.
├── playwright.config.ts          settings for every run: address, browser, retries, report
├── package.json                  the dependency list and the npm shortcuts
├── tsconfig.json                 tells the editor the tests are TypeScript
├── .github/workflows/playwright.yml   runs the suite on GitHub after every push
├── pages/                        page objects: where the page elements live
│   ├── LoginPage.ts              sign in
│   ├── DashboardPage.ts          the home page, and the measuring helpers for the layout tests
│   ├── TutorialPage.ts           the four tutorial steps, including Interview Type and the microphone step
│   └── ProfilePage.ts            the three Settings sections
├── tests/                        the tests themselves, one file per flow
│   ├── layout.spec.ts
│   ├── interview-type.spec.ts
│   ├── microphone-step.spec.ts
│   └── profile-validation.spec.ts
└── demo-app/                     the practice app the tests run against
    ├── index.html                login screen
    ├── dashboard.html            home page
    ├── tutorial.html             the tutorial, four steps
    ├── settings.html             Projects, Education, Work Experience
    ├── app.css, app.js, tutorial.js, settings.js
    └── serve.mjs                 a small web server, so no extra package is needed
```

---

## 7. Pointing the tests at the real app

The address is set in one place, at the top of `playwright.config.ts`:

```ts
const BASE_URL = process.env.BASE_URL ?? 'http://127.0.0.1:4173';
```

If you set `BASE_URL`, the tests use that address and the local practice app does
not start.

Windows PowerShell:

```powershell
$env:BASE_URL="https://example.com"; npx playwright test
```

Windows Command Prompt:

```cmd
set BASE_URL=https://example.com && npx playwright test
```

macOS or Linux:

```bash
BASE_URL=https://example.com npx playwright test
```

**Expect the tests to fail the first time you do this.** The addresses of the page
elements in `pages/*.ts` were written for the practice app. The real app has its own
HTML, so those locators will not match.

To find the real ones, open the page you need and let Playwright write the locator
for you:

```bash
npx playwright codegen https://example.com
```

Click the element you want, and Playwright prints the locator to use. Paste it into
the matching file in `pages/`. Two rules when you do:

1. Prefer `getByRole('button', { name: 'Next' })` or `getByLabel('Interview Type')`.
   They survive redesigns, because they look at what a user sees, not at the
   structure of the HTML.
2. Never use long CSS chains like `div > div:nth-child(3) > span`. They break the
   next time someone changes the layout.

You will also need a way to be signed in. The practice app signs in through its own
form. A real account should not be typed into a test file. Playwright has a feature
for this called `storageState`: you sign in once, save the browser session to a file,
and reuse it. Keep that file out of the repository, and keep the password in a
GitHub secret.

---

## 8. How the four pieces fit together

1. **The config** (`playwright.config.ts`) holds every setting in one place: the
   address, the browser, how many retries, where the report goes. Nothing is
   scattered through the tests.
2. **The page objects** (`pages/`) hold the locators. A locator is the instruction
   "find this element". Because they live in one file per page, a change to the app
   means editing one file, not every test. This is the part interviewers ask about.
3. **The specs** (`tests/`) hold the test steps and the expectations. They read like
   the manual steps: open the page, do the action, check the result. They never
   contain a raw locator.
4. **The workflow** (`.github/workflows/playwright.yml`) runs all of it on GitHub
   after every push, on a fresh machine, and keeps the HTML report as a download.
   That is the difference between "tests I run on my laptop" and "tests the team
   runs on every change".

---

## 9. How to explain this in an interview

**"What does this project do?"**
It takes 14 of the 20 manual test cases I wrote for Interview Man and runs them
automatically with Playwright. The whole suite runs in about ten seconds, and GitHub
Actions runs it on every push.

**"Does it test the real site?"**
No. It runs against a small practice app I built, because the real app needs an
account and I did not want to invent selectors for pages I could not see. The address
is one config value, so switching it over is a small job: set `BASE_URL` and update
the locators in the page objects. I would rather show a suite that passes honestly
than one that is pointed at a site and guesses.

**"Why page objects?"**
So the locators live in one place. If the app changes a button, I edit one file
instead of ten tests. It also makes the tests readable: the test says "sign in as a
user", not "type into the third input on the page".

**"What is a flaky test?"**
A test that passes and fails on the same code. The usual causes are fixed waits and
slow pages. I avoid them by never using `waitForTimeout`: Playwright waits for the
element it needs, with a timeout, and fails with a clear message if the element never
appears. On CI I allow two retries, and a test that only passes on a retry is a
signal, not a fix.

**"How do you know the tests actually catch the bug?"**
I put the bug back on purpose. I removed the Interview Type check, made the Allow
button do nothing, and removed the empty-entry validation. The matching tests went
red: TC-011, TC-012, TC-015, TC-018, TC-019 and TC-020. Then I restored the code and
everything passed again. A test that cannot fail is not a test.

**"What would you automate next?"**
The iOS cases need a different tool, Appium or XCUITest, so that is a separate
project. On the web side, the next thing I would add is a sign-in that uses a saved
session instead of the login form, so the suite can run against a real staging
account.

---

## 10. Things I know are still weak

- The practice app treats every field in a profile entry as required. My manual cases
  say "required fields" without listing them, so I made the simplest reading.
- TC-015 needs the full Chromium build, not the lighter headless shell Playwright
  uses by default, because the headless shell has no microphone. That is why
  `playwright.config.ts` sets `channel: 'chromium'`.
- The suite covers one browser (Chromium). Firefox and WebKit are a config change,
  but I have not run them, so I am not claiming them.
- There is no test data setup. Each test creates what it needs and leaves it behind
  in the practice app's memory, which resets on reload.
