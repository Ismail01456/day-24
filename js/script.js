// select HTML element
const heading = document.querySelector("h1");
const paragraph = document.querySelector("p");
const button = document.querySelector("button");
const list = document.querySelector("ul");
const image = document.querySelector("img");

// Change heading text
heading.textContent = "I am learning DOM manipulation!";

// Change paragraph text
paragraph.textContent = "JavaScript makes webpages interactive.";

// Add a css class
heading.classList.add("highlight");

//Toggle the CSS class
heading.classList.toggle("highlight");

// Add the CSS class again
heading.classList.add("highlight");

// Change image attributes
image.src = "images/mood2.jpg";
image.setAttribute("alt", "My example picture");

// Change list items
const item1 = document.createElement("li");
item1.textContent = "Learning JavaScript";

const item2 = document.createElement("li");
item2.textContent = "Coding";

const item3 = document.createElement("li");
item3.textContent ="Reading";

const item4 = document.createElement("li");
item4.textContent ="Swimming";

list.append(item1, item2, item3, item4); // Add the items to the list

// Mood Changer
let mood = "happy";

function  changeMood() {
    if (mood === "happy"){
        heading.textContent = "today is a peacefull day!";
        document.body.style.backgroundColor = "lightblue";
        mood = "peacefull";
    }
    else if(mood === "peacefull"){
        heading.textContent = "Today is an exciting day!";
        document.body.style.backgroundColor = "lightyellow";
        mood = "excited";
    }

    else{
        heading.textContent = "Today is happy day!";
        document.body.style.backgroundColor = "lightgreen";
        mood = "happy";
    }
}

// Run the function once
changeMood();