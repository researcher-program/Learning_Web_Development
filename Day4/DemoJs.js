
// Selecting Elements

document.getElementById("title");
document.querySelector("h1");

// Changing Content
document.getElementById("title").textContent = "New Text";

// Changing Style

document.getElementById("title").style.color = "red";

// Events (User Actions)

button.addEventListener("click", function() {
  console.log("Clicked!");
});

// Common events: click, input, mouseover

// Dark / Light Mode Toggle 🌙☀️

document.body.style.backgroundColor = "black";