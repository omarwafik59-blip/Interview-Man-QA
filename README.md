# Interview Man — QA Portfolio

Manual QA work on **Interview Man**, a voice-based interview practice app that asks interview
questions and records spoken answers. It runs as a web app and as an iOS app.

This is a self-directed practice project. I tested the app on my own, wrote the test cases, wrote
the defect reports and captured the evidence. Nothing here was done by a team.

## What was tested

**iOS app on iPhone**
- Login screen: content visibility and usability when the device is rotated to landscape.
- Interview session: whether the interview question stays readable while an answer is being recorded.

**Web app in Chrome on Windows 11**
- Page layout after the browser window is resized smaller and then restored.
- Tutorial flow, including the Interview Type input and the microphone permission step.
- Profile sections in Settings (Projects, Education, Work Experience) and their input validation.

## Approach

- Manual, black-box testing of the flows above. No automation, no test management tool: cases and
  defects were kept in spreadsheets.
- Test design covered the normal path plus the cases most likely to break: invalid text input,
  empty required fields, device orientation changes and browser window resizing.
- Every defect is written the way a developer needs it: steps to reproduce, expected behaviour,
  actual behaviour, severity, priority and environment, with a screenshot attached in the
  Attachment column of the spreadsheet.
- The test case suite covers the same flows as the bug report, so each case can be traced to the
  flow in which a defect was reported.

## Defects found

Six defects: five Medium, one Low. Four on the web app, two on the iOS app.

| Bug ID | Title | Severity | Environment |
| --- | --- | --- | --- |
| BUG-001 | Login screen content is cut off in landscape mode and cannot be scrolled | Medium | iOS app, iPhone |
| BUG-002 | Interview question is partially hidden by recording controls | Medium | iOS app, iPhone |
| BUG-003 | Page layout does not resize correctly after the browser window is restored | Medium | Web, Chrome on Windows 11 |
| BUG-004 | Interview Type field accepts invalid input values | Medium | Web, Chrome on Windows 11 |
| BUG-005 | Allow button on the microphone tutorial step does not perform any action | Low | Web, Chrome on Windows 11 |
| BUG-006 | Profile sections allow creation of empty entries without validation | Medium | Web, Chrome on Windows 11 |

## What is in this repo

- `BugReport.xlsx` — the defect report: six defects (BUG-001 to BUG-006) with steps, expected and
  actual behaviour, severity, priority and environment, and seven screenshots embedded in the
  Attachment column.
- `InterviewMan_TestCases.xlsx` — 20 manual test cases written for the same flows, each mapped to
  the reported defect its flow covers. It is a test design sheet: execution results are not recorded
  in it, and the six defects in the bug report are the record of what the testing found.
- `README.md` — this file.

The test case suite belongs to the same project as the bug report and covers the same flows. The bug
report is the record of what was found; the test sheet does not report results.

## What I did myself

All of it. I designed the test cases, tested the app manually, wrote the defect reports and captured
the screenshots. Single tester, no handover. Severity and priority are my own assessment of impact
and urgency, not a triage agreed with a development team.

## Scope and limitations

- One build and one tester. There was no regression run after any fix.
- No written requirements or specifications were available. Expected behaviour comes from what the
  interface presents and what a user would reasonably expect from it.
- Web testing was on Chrome on Windows 11 only. iOS testing was on one iPhone only. No other
  browsers, no other devices, no Android.
- The microphone permission step was tested in a normal browser session; browser-level permission
  handling in other configurations was not covered.
- This work is not affiliated with the owners of the app. It was carried out as an ordinary user of
  the publicly available application.

## Automated tests - 14 of the web test cases are automated with Playwright. See [PLAYWRIGHT-README.md](PLAYWRIGHT-README.md).
