// Day 26 TODO: select the form, input, and feedback element.
// TODO: register a submit listener on the form, not only a click listener.
// TODO: prevent default submission; read and trim the current input value.
// TODO: give useful blank/whitespace feedback or a fictional greeting.
// TODO: use textContent for the visible result. No completed answer is supplied.

//Selecting the HTML elements
const nicknameForm = document.querySelector("#nicknameForm")
const nicknameInput = document.querySelector("#nicknameInput")
const feedback = document.querySelector("#feedback")

//  Prevent the browser from reloading the page
//  and allow users to stay on the page  
nicknameForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Read and clean nickname, prevent whitespaces
    const nickname = nicknameInput.value.trim();

    if (nickname ==="") {
        feedback.textContent = "Please enter a nickname before joining the adventure";
    } else {
        feedback.textContent = `Welcome, ${nickname}! Get ready to explore the wildlife of West Africa`;
    }

});


