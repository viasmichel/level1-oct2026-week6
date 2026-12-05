// Day 28 TODO: create three fictional { title, topic, minutes } objects.
// TODO: select the result list and count/status elements.
// TODO: define renderActivities(items), clearing rows before the loop.
// TODO: create safe DOM rows with all three properties and an accurate count.
// TODO: render initial data; test empty and repeat cases; restore initial data.
// No completed answer is supplied.


//Step1: Create an array containing three activity objects
const activities = [{
    title: "Explore the Rainforest",
    topic: "Wildlife",
    minutes: 30
},
{
    title: "Discover the Wildlife Trail",
    topic: "Animal Observation",
    minutes: 45
},
{
    title: "Visit the Bamboo Forest",
    topic: "Forest Conservation",
    minutes: 25

}];

//Step2: Read and display the first activity's information
console.log("First activity object:", activities[0]);
console.log("First activity title:", activities[0].title);
console.log("First activity topic:",activities[0].topic);
console.log("First activity duration:",activities[0].minutes);

//Step3: Display the number of the activities
console.log("Total activities:",activities.length);

//Step4: Defining the function: Create the function to display activities
function renderActivities(items) {

    //Clear the previous activity to prevent duplicates
    activityList.replaceChildren();

    //Go through each activity object.The loop visit
    //each activity object one at a time
    for (const activity of items) {
        
        //Create a new list item. 
        const listItem = document.createElement('li');
        
        //Display the activity title and places the activity's title
        //inside that heading
        const title = document.createElement("h3");
        title.textContent = activity.title;
        
        //Display the activity topic
        const topic = document.createElement("p");
        topic.textContent = `Topic: ${activity.topic}`;

        //Display the activity duration
        const duration = document.createElement("p");
        duration.textContent = `Duration: ${activity.minutes} minutes`;

        //Adding the three elements inside the same list item
        listItem.append(title, topic, duration);

        //Adding the complete list item to the main list
        activityList.append(listItem);

    }

        //Update the total activity count
        activityCount.textContent = `Total activities: ${items.length}`;
    }

    //Step5:Display the three activities when the page loads
    renderActivities(activities);

    



