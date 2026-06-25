

// 1. Adding Events(3 Ways)
    // 1.1) Inline (❌ Not recommended)
<button onclick="alert('Clicked!')">Click</button>

    // 1.2) DOM Property (⚠️ Problem: Only one handler allowed)
const btn = document.querySelector("button");
btn.onclick = () => console.log("Clicked");

    // 1.3) addEventListener (✅ Best Practice): Multiple listeners, More control
btn.addEventListener("click", () => {
  console.log("Clicked");
});

// 2. Event Object (Core Concept 🔥):Every event gives an event object
btn.addEventListener("click", (event) => {
  console.log(event);
});
// Or,
btn.addEventListener("click", (e) => {
  console.log(e);
});

    // 2.1) Important Properties:

event.target      // clicked element
event.currentTarget // listener attached element
event.type        // event type
event.clientX     // mouse position
event.key         // pressed key

// 3. Common Event Types
    // 3.1) Mouse Events
click, dblclick, mouseover, mouseout, mousemove

const box = document.querySelector("#box");

box.addEventListener("mouseover", () => {
  box.style.background = "blue";
});

box.addEventListener("mouseout", () => {
  box.style.background = "red";
});

    // 3.2) Keyboard Events
keydown, keyup, keypress

document.addEventListener("keydown", (e) => {
  console.log("Key pressed:", e.key);
});

    // 3.3) Form Events
submit, change, input, focus, blur

/*
<form id="form">
  <input type="text" id="name" />
  <button>Submit</button>
</form>
*/
const form = document.getElementById("form");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop reload
  console.log("Form submitted");
});

    // 3.4) Windows Events
load, resize, scroll


// 4. Event Bubbling vs Capturing
  // 4.1) Bubbling(default)
document.querySelector("div").addEventListener("click", () => {
  console.log("DIV clicked");
});
document.querySelector("button").addEventListener("click", () => {
  console.log("BUTTON clicked");
}); /* Click button → logs:BUTTON clicked, DIV clicked */

  // 4.2) Capturing Mode
div.addEventListener("click", handler, true); /* Now it runs top → bottom */

// 5. Stop Propagation:
button.addEventListener("click", (e) => {
  e.stopPropagation();
}); /* Prevents bubbling */

// 6. Prevent Default Behavior
e.preventDefault();
/*
Used for:
1.Forms (stop reload)
2.Links (stop navigation)
 */

// 7.Event Delegation (Advanced):Instead of adding events to many elements:
document.querySelector("#list").addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    console.log(e.target.textContent);
  }
}); /* Works for dynamic elements too */

// 8.Removing Event Listeners
function handleClick() {
  console.log("clicked");
}
btn.addEventListener("click", handleClick);
btn.removeEventListener("click", handleClick);

// 9. Once, Passive, Capture Options
btn.addEventListener("click", handler, {
  once: true,    // runs once
  passive: true, // better scroll performance
  capture: true  // capturing phase
});

// 10.Custom Events (Advanced)
const event = new Event("myEvent");
document.addEventListener("myEvent", () => {
  console.log("Custom event triggered");
});
document.dispatchEvent(event);

// 11. Real Project Example 
/*
<button id="btn">Click me</button>
<p id="count">0</p>
*/
let count = 0;

const btn = document.getElementById("btn");
const display = document.getElementById("count");

btn.addEventListener("click", () => {
  count++;
  display.textContent = count;
});

// 12. Event Loop Connection (Advanced Concept)
/*
1.Events go into: Callback Queue
2.Handled by: Event Loop
 */
console.log("Start");
setTimeout(() => {
  console.log("Timeout");
}, 0);
console.log("End");
/*Output:
Start
End
Timeout
// Because of event loop scheduling
*/