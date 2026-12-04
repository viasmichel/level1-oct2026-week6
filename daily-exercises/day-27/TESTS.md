# Day 27: test record

**Browser/version:** Google Chrome

**Date:** 12/03/2026

**Page/path tested:** daily-exercises/day-27/index.html

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                        | Actual observation                                                                                                                                   | Result / repair / retest |
| ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| Before push: array has exactly three own fictional title strings.                         | I created an array called activities.It contains 3 fictional titles: Explore the Rainforest, Discover the Wildlife Trail and Visit the Bamboo Forest | pass                     |
| Index `0`: first title and starting length are observed and recorded.                   | Length is 3 and the first title at index 0 was "Explore the Rainforest." Vakues appeared in the Chrome Console                                       | pass                     |
| After one push: source array has four titles; observed length is four.                    | I used .push to add title "Explore the River Ecosystem" to the array. the new length is now 4 in the console                                         | pass                     |
| Initial render: four rows match the array titles and count.                               | The webpage displays all 4 available activities                                                                                                      | pass                     |
| Call renderTitles again with same array: still four rows, no duplicates or source growth. | I use renderTitles(activities) a second time to make the page  displayed 4 activities                                                               | pass                     |
| 320 px and 1280 px: readable list/status without horizontal scrolling.                    | When tested 320px and 1280px content and activity list remain readable and well fitted the screen                                                    | pass                     |
| Console through load/repeat render: no unexpected JavaScript errors.                      | When refreshed, no JavaScript red errors appeared                                                                                                    | pass                     |

## One finding

I did not encountered any problem
