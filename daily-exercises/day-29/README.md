# Day 29: Find matching activity objects

**Class:** Thursday, December 3, 2026

**Assignment:** Part of Assignment 1; this day earns up to 1 of its 5 points.

**Due:** Sunday, December 6, 2026, 10:59 p.m. CST (America/Tegucigalpa).

## Files and run instructions

From the repository root, edit `daily-exercises/day-27/index.html`, `style.css`, and `script.js`. This README and `TESTS.md` stay beside those files. Save everything. Open this folder's `index.html` in a browser from Finder/File Explorer, or follow [the exercise navigation](../index.html). Refresh after edits and use the browser Console. Do not run the DOM script with Node.

## Build it step by step

1. Create this day's own three-object array with `title`, `topic`, and numeric `minutes`. Choose original fictional titles so one query finds one result and another finds at least two.
2. Build a labeled search form, native submit button, result list, and polite status paragraph in `index.html`. Keep the form present in every result state. Empty submission is a reset; do not block it with `required`.
3. Define `findActivities(items, query)`. Normalize query with `.trim().toLowerCase()`, create a new array, and use `for...of` plus `.push()` to collect objects whose lowercased titles `.includes()` the query. Return the new array, including for blank/whitespace input. Do not mutate or return the original array. Do not use `.filter()` in place of the required loop.
4. Define a separate `renderActivities(items)`. Clear previous rows, create safe DOM elements with `document.createElement`/`.textContent`, append them, and update the status. A no-match result leaves zero rows and helpful feedback. Do not use `innerHTML`.
5. Render all three objects on load. On form submit, prevent the default, read current `.value`, call the search function, then render the returned collection. Erase/submit empty input to restore all. Preserve usable keyboard focus.
6. Save, open this day's `index.html` in a browser, complete every `TESTS.md` case with your actual queries and observations, repair/retest, then commit/push and inspect GitHub.

## Explain your own work

- Your fictional collection and useful test queries (one/multiple/zero):

I created 3 ficitional nature activities: Explore the Rainforest,  Discover the Wildilfe and Visit the Bamboo Forest with related title, topic and duration in minutes.  I used rainforest for one result, forest for 2 results and mountain for no matching

- Explain findActivities parameters, returned value, and why the result is a new array:

This function receives 2 parameters; 'items' a collection of activities  and 'query' contains the text entered by user. The function removes unnecessary spaces and convert the query to lowercase. It matches each activity title to repective objecs and return new array

- Trace a real query from form value to matching collection to visible rows:

When I entered 'forest', the submission event is triggered. The 'event.preventDefault()' prevent the browser from reloading and JavaScript reads the input value with 'searchInput.value and passes it with the original 'activities' array to 'findActivities()'. Results are passed to 'renderAcrtivities ()' to display corresponding activity rows on the page

- Explain the separate search/render responsibilities:

I used 2 differentes functions: 'findActivities()' to search and find activities and 'renderActivities()' to display activities and 'activityList.replaceChildren()' prevent duplicates

- What confirms the source array still has its original three objects?

I used Chrome Developer Tools for the testing the arrays. 'testResults!==activities returned 'true' confiming that search results were stored in a different array. 'activity.length remained 3 and 'testResults.length returned 2 for search for 'forest'. This confirm that the original collection retained all 3 activity objects

- Issue/repair/retest or honest no-issue finding:

I used 'queries' in 'findActivities()' function instead of 'query'. This caused a JavaScript 'ReferenceError. I corrected it to 'query' in script.js

## Ready for review

- [ ] Required behavior works in this day's own page.
- [ ] [TESTS.md](TESTS.md) contains actual observations, not prefilled claims.
- [ ] These explanations match your own element/function names and data.
- [ ] Intended changes are committed, pushed, and visible in your public repository.

[Back to root README](../../README.md). Submit only the root public repository URL to Moodle Assignment 1; do not submit a day-folder or live URL. Submit the same root URL separately to Assignment 2. See the complete assignment in the Week 6 student pack for the rubric.
