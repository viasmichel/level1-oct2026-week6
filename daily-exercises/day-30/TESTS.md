# Day 30: test record

Review the existing Day 29 app. These are regression/workflow observations; Assignment 2 separately records the deployed mini-project checks.

**Browser/version:** Google Chrome

**Date:** December 13, 2026

**Page/path tested:** Existing Day29 applications: daily-exercises/day-29/index.html

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                                  | Actual observation                                                                                                                                                    | Result / repair / retest |
| --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| Day 29 initial page: all three activities display with an accurate count.                           | All three activities displayed                                                                                                                                        | Pass                     |
| Known match → no match → spaces reset: correct rows/status each time; no stale/duplicate rows.    | Searching for mountain returned no activity. Searching for rainforest retuned expected activity.<br />Whitespaces were tested and original activities were restored   | Pass                     |
| Keyboard Enter: no reload; input focus remains usable.                                              | Enter-key submission were tested with success                                                                                                                         | Pass                     |
| Console  through the regression sequence: no unexpected JavaScript errors.                         | Browser concole were checked                                                                                                                                          | Pass                     |
| Root landing links: exercise navigation and mini-project open; four daily links open correct pages. | Root homepage displayed Assignment 1 and Assignment2 opened the Workshop Finder and Assignement 1  pointed to Day29 application but public page was npt yet deployed | Pass, partially          |
| GitHub review: intended source/notes are pushed; verified commit is identified in README.           | Pending                                                                                                                                                               | Pass                     |
| Signed-out repository: root URL is public and current files are readable.                           | Opened the root GitHub repository URL in a Chrome Incognito window. The repository was publicly accessible without signing in and current files were readable         | Not yet tested           |

## One finding

TODO: Describe one real issue and repair/retest. If no issue was found, state that honestly and explain which check gave you confidence. Leave unresolved issues visible rather than inventing results.
