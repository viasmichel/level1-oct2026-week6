# Workshop finder — local: test record

Use your own planned query strings. Run both local and deployed checks; do not copy one set of observations into the other without testing.

**Browser/version: Google Chrome**

**Date:** 12/

**Page/path tested:** mini-project/index.html-local browser

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                                    | Actual observation                                                                         | Result / repair / retest |
| ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------ |
| Initial load: all three workshops show title plus at least two useful properties and accurate status. | Three workshops displayed with titles,topics and duration                                  | PASS                     |
| One-match title fragment (record exact input): exactly the intended workshop.                         | Search for "rainwater' one workshop displayed: Rainwater Harversting for Small Farms       | PASS                     |
| Multiple-match title fragment (record exact input): at least two intended workshops.                  | Search for 'soil'. 2 soil related workshops displayed                                     | PASS                     |
| Mixed-case known query: same intended results.                                                        | Search for 'SOIL' and the 2 soil related workshops displayed                               | PASS                     |
| Known query with leading/trailing spaces: same intended results.                                      | Search with 'rainwater' and spaces: one result displayed                                   | PASS                     |
| No-match query after matching: no stale rows; helpful zero-result status.                             | Search with 'beekeeping': No match                                                         | PASS                     |
| Empty submit after filtering: all workshops return.                                                   | All 3 workshops were displayed                                                             | PASS                     |
| Spaces-only submit after filtering: all workshops return.                                             | All 3 workshops display                                                                    | PASS                     |
| Repeated match/no-match/reset: no duplicate rows; original three-object collection unchanged.         | No duplicate when search with <br />soil, rainwater,soil'                                 | PASS                     |
| Keyboard Tab/Enter: visible focus, no reload, form/input remains usable after results update.         | Tab moves focus to search input and pressing 'Enter' is usable aftet resuls were displayed | PASS                     |
| Accessibility inspection: visible associated label and polite status are present.                     | Label and polite are verified. Accessibility markup is present                             | PASS                     |
| 320 px: readable usable form/results; no horizontal scrolling.                                        | Page fitted the viewport                                                                   | PASS                     |
| 1280 px: readable usable form/results; no horizontal scrolling.                                       | Page fitted the viewport and dsiplayed correctly                                           | PASS                     |
| Browser Console through load/search/reset: no unexpected errors.                                      | No unexpected errors                                                                       | PASS                     |

## One finding

The workshop topic and duration were mistakenly assigned to the title element instead of their repsective paragraph elments in renderWorkshops()

I corrected the assignmens to topic.textContent and duration.testContent

Deployed Pages checks — separate observations

**Actual live URL:**

[viasmichel.github.io/level1-oct2026-week6](https://viasmichel.github.io/level1-oct2026-week6/)

[viasmichel.github.io/level1-oct2026-week6/mini-project/index.html](https://viasmichel.github.io/level1-oct2026-week6/mini-project/index.html)

**Browser/version and date:**

Google Chrome, December 11, 2026

**Source-code commit deployed and tested (hash or URL):**

be5d483 - Complete Week 6 Assignment 2 workshop finder.

**Pages source verified:** TODO: `main`, `/ (root)`

**Root landing → mini-project link works:**

PASS- When I clicked  from the published root lanfing page, the workshop finder opened successfully

Test the actual live `/level1-week6/mini-project/` app after Pages succeeds. A local pass or successful push does not prove the live copy works. Record actual observations below. If code changes later, redeploy and rerun affected checks. Commit/push this record; documentation may create a later commit than the source-code deployment you tested.

| Deployed input/check and expected result                                                              | Actual deployed observation                                                                | Result / repair / retest |
| ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------ |
| Initial load: all three workshops show title plus at least two useful properties and accurate status. | Three workshops displayed with titles,topics and duration                                  | PASS                     |
| One-match title fragment (record exact input): exactly the intended workshop.                         | Search for "rainwater' one workshop displayed: Rainwater Harversting for Small Farms       | PASS                     |
| Multiple-match title fragment (record exact input): at least two intended workshops.                  | Search for 'soil'. 2 soil related workshops displayed                                     | PASS                     |
| Mixed-case known query: same intended results.                                                        | Search for 'SOIL' and the 2 soil related workshops displayed                               | PASS                     |
| Known query with leading/trailing spaces: same intended results.                                      | Search with 'rainwater' and spaces: one result displayed                                   | PASS                     |
| No-match query after matching: no stale rows; helpful zero-result status.                             | Search with 'beekeeping': No match                                                         | PASS                     |
| Empty submit after filtering: all workshops return.                                                   | All 3 workshops were displayed                                                             | PASS                     |
| Spaces-only submit after filtering: all workshops return.                                             | All 3 workshops display                                                                    | PASS                     |
| Repeated match/no-match/reset: no duplicate rows; original three-object collection unchanged.         | No duplicate when search with soil, rainwater,soil'                                        | PASS                     |
|                                                                                                       |                                                                                            |                          |
| Keyboard Tab/Enter: visible focus, no reload, form/input remains usable after results update.         | Tab moves focus to search input and pressing 'Enter' is usable aftet resuls were displayed | PASS                     |
| Accessibility inspection: visible associated label and polite status are present.                     | Label and polite are verified. Accessibility markup is present                             | PASS                     |
| 320 px: readable usable form/results; no horizontal scrolling.                                        | Page fitted the viewport                                                                   | PASS                     |
| 1280 px: readable usable form/results; no horizontal scrolling.                                       | Page fitted the viewport                                                                   | PASS                     |
| Browser Console through load/search/reset: no unexpected errors.                                      | No unexpected errors                                                                       | PASS                     |

### Deployment follow-through

- Deployment failure and repair, or no deployment issue observed:

No deployment failure was observed

- Final documentation pushed and latest Pages status/site checked:

Documentation commited in '5bc92b2' and pushed successfully to 'origin/main'. The published website was checked after deployment and workshop finder was fully accessible

- Known remaining issue, or “no known remaining issue”:

No known functional issue observed during the live workshop finder tests completed
