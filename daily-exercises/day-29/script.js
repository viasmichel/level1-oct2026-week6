// Day 29 TODO: create an original three-object activity collection.
// TODO: define findActivities(items, query) returning a NEW array.
// TODO: trim/lowercase the query; loop, compare lowercase titles/includes, push matches.
// TODO: keep original data unchanged; blank/whitespace query returns all in a new array.
// TODO: define a separate safe renderActivities(items), clearing previous rows.
// TODO: render all initially; connect form submit -> preventDefault -> value -> find -> render.
// TODO: update polite count/no-match feedback. No completed answer is supplied.


//Sept1: Create an array containing three fictional activity object

const activities = [{
    title: "Explore the Rainforest",
    topic: "Wildlife",
    minutes: 30,
    image:"images/rainforest.png"

},
{
    title: "Discover the Wildlife Trail",
    topic: "Animal Observation",
    minutes: 45,
    image:"images/wildlife-trail.png"
},
{
    title: "Visit the Bamboo Forest",
    topic: "Forest Conservation",
    minutes: 25,
    image:"images/bamboo-forest.png"
}];

//Step2: Create the search function

function findActivities(items, query) {

    //Remove extra spaces and ignore uppercase/lowercase differences
    const normalizedQuery = query.trim().toLowerCase();

    //Create a new array to store matching activities
    const matches = [];

    //Examine each activity
    for (const activity of items) {

        //Check whether the activity title contains the search query
        if (activity.title.toLowerCase().includes(normalizedQuery)){

            //Add matching activity to the new array
            matches.push(activity);
    }
}

//Return the matching activities
return matches;
}

//Step3: Selecting HTML elements in JavaScript

const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const activityList = document.querySelector("#activityList");
const activityCount = document.querySelector("#activityCount");

//Step4: Create the display function

function renderActivities(items){

    //Clear previous results before displaying new ones
activityList.replaceChildren();

//Examine each activity
for (const activity of items) {

    //Create a list item
    const listItem = document.createElement("li");

    //Create and display the activity title
    const title = document.createElement("h3")
    title.textContent = activity.title;

    //Create and display the activity topic
    const topic = document.createElement("p");
    topic.textContent = `Topic: ${activity.topic}`;

    //Create and display the activity duration
    const duration = document.createElement("P");
    duration.textContent = `Duration:${activity.minutes} minutes`;

    //Put the elements title, topic and duration inside the list item
    listItem.append(title, topic, duration);

    //Add the completed list item to the activity list
    activityList.append(listItem);
}
    //Display the number of matching activities
    if (items.length === 0) {
       
        activityCount.textContent=
        "No matching activities found. Try another search.";

    }else{
        activityCount.textContent =
        `Found ${items.length} ${items.length === 1 ? "activity" : "activities"}.`;

    }
}

//Step5: Handle the search form submission

searchForm.addEventListener("submit", function(event) {

    //Prevent the browser from refreshing the page
    event.preventDefault();

    //Read the text entered by the user
    const query = searchInput.value;

    //Find activities matching the search query
    const matchingActivities = findActivities(activities, query);

    //Display the matching activities
    renderActivities(matchingActivities);

});

//Step6: Display all activities when the page first load
//to ensure all three activities appear when the webpage opens
renderActivities(activities);
