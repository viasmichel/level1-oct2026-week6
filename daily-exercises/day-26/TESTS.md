# Day 26: test record

**Browser/version:** TODO

**Date:** TODO

**Page/path tested:** TODO

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                     | Actual observation                                                                          | Result / repair / retest |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------ |
| Initial page: visible input label and instructions; no unexpected error.               | The page open correctly. I saw instructions, nickname label, and join the adventure message | pass                     |
| Submit empty input: helpful feedback, no page reload.                                  | A message asking me to enter a nickname appeared                                            | pass                     |
| Submit only spaces: helpful feedback, no page reload.                                  | The application treated the spaces I entered as empty and displayed the appropriate message | pass                     |
| Submit `Sky`: greeting uses `Sky` without surrounding spaces.                      | The greeting display sky with no spaces                                                     | pass                     |
| Submit `<b>Sky</b>`: literal text appears; no HTML interpretation.                   | The nikname appeared in plain text in the greeting message                                  | pass                     |
| Tab/Enter: focus is visible; Enter in the input submits and the input stays usable.    | The keyboard focus was visible                                                              | pass                     |
| 320 px and 1280 px: readable content and usable controls without horizontal scrolling. | Content and form remained visible                                                           | pass                     |
| Console through load/submissions: no unexpected JavaScript errors.                     | No red error appeared                                                                       | pass                     |

## One finding

I encountered 2 problemes and corrected them. Fistr I accidentally assigned the same ID to the form and the imput field in the index.html. I corrected by giving the form the ID nicknameForm and keeping nicknameInput for the text field.

Second, my greeting displayed ${nickname} instead of the actual name. I discovered and used single quotation marks instead of backticks. I corrected it, saved the file and refereshed the page and when I entered SafariStar it worked. These corrections helped me bettre inderstand how HTML element IDs connect to JavaScript
