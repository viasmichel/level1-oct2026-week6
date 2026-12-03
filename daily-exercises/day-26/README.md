# Day 26: Read a nickname from a form

**Class:** Monday, November 30, 2026

**Assignment:** Part of Assignment 1; this day earns up to 1 of its 5 points.

**Due:** Sunday, December 6, 2026, 10:59 p.m. CST (America/Tegucigalpa).

## Files and run instructions

From the repository root, edit `daily-exercises/day-26/index.html`, `style.css`, and `script.js`. This README and `TESTS.md` stay beside those files. Save everything. Open this folder's `index.html` in a browser from Finder/File Explorer, or follow [the exercise navigation](../index.html). Refresh after edits and use the browser Console. Do not run the DOM script with Node.

## Build it step by step

1. Edit `index.html` in this folder. Add a meaningful page title, heading, fictional activity introduction, and a form. Give the text input a unique ID and an associated visible label. Add a native submit button and a feedback paragraph with `role="status"` or `aria-live="polite"`.
2. Keep the external stylesheet and deferred script links. Add readable, responsive CSS with visible focus. Use fictional nicknames only.
3. In `script.js`, select the form, input, and feedback. Listen to the form's `submit` event. Call `event.preventDefault()` inside the handler so Enter and button submission stay on the page.
4. Read `.value` inside the handler and `.trim()` it. Empty and spaces-only input must give helpful feedback. Your JavaScript must handle those cases, rather than relying only on native `required` validation.
5. For valid input, display a greeting including the trimmed nickname and your activity through `.textContent`. Do not use `innerHTML`.
6. Save all files, open this folder's `index.html` in a browser, and run every check in `TESTS.md`. Fix and retest errors. Commit/push your meaningful changes and inspect them on GitHub.

## Explain your own work

- Fictional activity and own element IDs:

Fictional activity= Wildlife Explorers Club.

The goal is to invite visitors to explore the wildlife of West Africa

- Why read the current `.value` inside the handler?

Because I want JavaScript to get the nickname entered by tj visitor at the time they submit the form as the program a;ways uses the last infomation probided

- Trace using your own names: `submit → preventDefault → trim → decision → textContent`:

When a visitor submit form, JavaScript detect it and even.preventDefault() prevents the browser from refreshing the page. nicknameInput.value.trim() reads the nickname and remove extra spaces. And if...else statrement checks if visitor entered a nickname. If the field is empty a message ask the visitor to enter a nickname. Otherwise the program uses feedback.textContent to display a personalized welcome message

- One issue/repair/retest, or honest no-issue finding:



I encountered 2 problemes and corrected them. Fistr I accidentally assigned the same ID to the form and the imput field in the index.html. I corrected by giving the form the ID nicknameForm and keeping nicknameInput for the text field.

Second, my greeting displayed ${nickname} instead of the actual name. I discovered and used single quotation marks instead of backticks. I corrected it, saved the file and refereshed the page and when I entered SafariStar it worked. These corrections helped me bettre inderstand how HTML element IDs connect to JavaScript

## Ready for review

- [ ] Required behavior works in this day's own page.
- [ ] [TESTS.md](TESTS.md) contains actual observations, not prefilled claims.
- [ ] These explanations match your own element/function names and data.
- [ ] Intended changes are committed, pushed, and visible in your public repository.

[Back to root README](../../README.md). Submit only the root public repository URL to Moodle Assignment 1; do not submit a day-folder or live URL. Submit the same root URL separately to Assignment 2. See the complete assignment in the Week 6 student pack for the rubric.
