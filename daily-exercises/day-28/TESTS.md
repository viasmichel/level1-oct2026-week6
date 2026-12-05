# Day 28: test record

**Browser/version:** Google Chrome 158.0.0.0

**Date:** 12/04/2026

**Page/path tested:** daily-exercises/day-28/index.html

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                     | Actual observation                                                                                       | Result / repair / retest |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------ |
| Object inspection: three records use title/topic strings and numeric minutes.          | The first object and total array length were all displayed                                               | Pass                     |
| Initial display: exactly three rows, each with title, topic, and labeled duration.     | All three activities appeared with respective titles, topics and durations                               | Pass                     |
| Property read: index `0` object and its `.title` value are distinguished in notes. | The complete first activity object was displayed and the title was diplayed separately                  | Pass                     |
| Repeat render: still three rows, no stale/duplicate rows.                              | When I called renderActivities (activities) a second time, three activities were displayed rather that 6 | Pass                     |
| Render empty array: zero rows and an accurate zero status.                             | The count changes tp zero                                                                                | Pass                     |
| Restore full array: initial three rows return.                                         | All three activities returned                                                                            | Pass                     |
| 320 px and 1280 px: all properties readable without horizontal scrolling.              | Content fitted at both settings                                                                          | Pass                     |
| Console through normal/empty/repeat checks: no unexpected JavaScript errors.           | No Red error                                                                                            | Pass                     |

## One finding

I had an extra closing brace in  renderActivities() function. I debug it to find it and correct it. I also forgot to  use ` renderActivities(activities);`to call the function so JavaScript was not executing it.  Available activities did not appeared on the web page. I debug it to find that out and wrote the missing tag to call the fucntion and have JavaScript execute it
