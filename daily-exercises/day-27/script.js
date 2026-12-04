// Day 27 TODO: create three fictional activity titles in an array.
// TODO: read/observe length and the first item; push a fourth title once.
// TODO: select the list and status elements.
// TODO: define renderTitles(items), clearing before a for...of loop.
// TODO: create each list item, set textContent, append it, and update the count.
// TODO: render and check a repeated render. No completed answer is supplied.


// Step1: Create an array with three fictional activities
const activities = [
    "Explore the Rainforest",
    "Discover the Wildlife Trail",
    "Visit the Bamboo Forest"];

    // Step2: Read the array Length and first title
    console.log("Starting number of activities:", activities.length);
    console.log("First activities:", activities[0]);

    //Step3: Add a fourth activity
    activities.push("Explore the River Ecosystem");

    //Step4: Read the new array length
    console.log("Number of activities after push:",activities.length);

    //Step5: Selecting HTML elements
    const activityList = document.querySelector("#activityList");
    const activityCount = document.querySelector("#activityCount");

    //Step6: Create a function to display the activities
    function renderTitles(items) {
        
        //Clear the list before adding new items
        //to prevent duplicate items when the function runs more that once.
        activityList.replaceChildren();
       
        // Go through each title in the array
        // to take each title from the array, one at a time.
        for(const title of items) {
        
            //JavaScript creates a new HTML list <li> item
            const listItem = document.createElement("li");

            // Put the activity title inside the list item
            //to place the current activity title inside the list item as text
            listItem.textContent = title;

            // Add the list item to the HTML list
            activityList.append(listItem);
        }

        //Update the activity count
        //to display the number of activities in the array
        activityCount.textContent = `Available Activities: ${items.length}`;

    
    }

    //Step7: Display the activities
    //This is a first call to display the four activities
    renderTitles(activities);

    //Step8: Test rendering a second time
    //This is a second call deliberately to test whether the function creates duplicate because we use
    //activityList.replacementChildren(); at the beginning of the function,
    // the second call should clear the first four
    //entries and recreate them. Expected result should be 4 rows not 8
    renderTitles(activities);