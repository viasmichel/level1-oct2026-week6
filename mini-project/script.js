// Mini-project TODO: create your OWN three-object fictional workshop collection.
// TODO: define a reusable function returning a NEW array of normalized title matches.
// TODO: use for...of and push; preserve the original data; blank means all.
// TODO: define a separate renderer that clears rows and uses safe DOM creation/textContent.
// TODO: render all initially and connect the form submit event without reloading.
// TODO: update accurate polite status/no-match feedback; keep keyboard focus usable.
// This is an incomplete scaffold, not an instructor answer.


// Step1: Creating an array containing three fictional workshops objects

const workshops = [
    {
        title:"Soil Health and Fertility Management",
        topic:"Soil Management",
        minutes: 60
    },

    {
        title:"Soil-Friendly Biological Pest Control",
        topic:"Biological Crop Protection",
        minutes: 90
    },

    {
    title:"Rainwater Harvesting for Small Farms",
    topic:"Water Conservation",
    minutes: 45
    }
];

//Step2: Create a function to find matching workshops

function findWorkshops(items, query) {
    
    //Remove extra spaces and ignore uppercase/lowercase differences
    const normalizedQuery = query.trim().toLowerCase();

    //Create a new array to store matching workshops
    const matches =[];

    //Examine each workshop in the array
    for (const workshop of items) {

        //Check wether the workshop title contains the search query
        if(workshop.title.toLowerCase().includes(normalizedQuery)) {
         
            // Add the matching workshop to the new array   

       matches.push(workshop);
     }
}
//Return the matching workshops
return matches;
}

//Step3: Selecting HTML elements using JavaScript
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const workshopList = document.querySelector("#workshopList");
const workshopStatus = document.querySelector("#workshopStatus");

//Step4: Creating a function to display workshops on the page
function renderWorkshops(items) {

    //Clear previous results before displaying new ones
    workshopList.replaceChildren();

    //Examine each workshop
    for (const workshop of items) {

        //Creating a list item
        const listItem = document.createElement("li");

        //Creating and display the workshop title
        const title = document.createElement("h3");
        title.textContent = workshop.title;

        //Creating and display the workshop topic
         const topic = document.createElement("p");
        topic.textContent = `Topic: ${workshop.topic}`;

        //Creating and display the workshop duration
         const duration = document.createElement("p");
        duration.textContent = `Duration: ${workshop.minutes} minutes`;

        //Put the title, topic and duration inside the list item
        listItem.append(title, topic, duration);

        //Add the completed list item to the workshop list
        workshopList.append(listItem);

    }

//Displaying the number of matching workshops
if (items.length === 0) {
    workshopStatus.textContent = 
    "No matching workshops found. Try another search.";
} else {
    workshopStatus.textContent = 
    `Found ${items.length} ${items.length === 1 ? "workshop" : "workshops"}.`;
}

}

//Step5: Handling the search form submission
searchForm.addEventListener("submit" , function(event) {

    //Prevent the browser from reloading the webpage
    event.preventDefault();

    //Getting the text entered by the visitor
    const query = searchInput.value;

    //Finding workshops matching the search query
    const matchingWorkshops = findWorkshops(workshops, query);

    //Displaying the matching workshops
    renderWorkshops(matchingWorkshops);

});

//Step6: Display all workshops when the page first loads
renderWorkshops(workshops);
