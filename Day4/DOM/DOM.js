s

/*
DOM (Document Object Model)
*/

/*
// Example HTML:

<body>
  <h1 id="title">Hello</h1>
  <button>Click</button>
</body>

// DOM Tree:

Window
 └── Document
       └── html
            └── body
                 ├── h1
                 └── button
 */

/*
// Example HTML:

<body>
  <h1 id="title">Hello World</h1>
  <p class="desc">Learning DOM</p>
</body>

// DOM Tree:

Window
 └── Document
       └── html
            └── body
                ├── h1 (id="title")
                └── p (class="desc")
*/

/*
*** Selecting Elements (Core of DOM Manipulation & Core Skill): ***
a) Modern Methods (IMPORTANT):
*/

// 1) getElementById

const title = document.getElementById("title");
console.log(title);

// 2)getElementsByClassName

const desc = document.getElementsByClassName("desc");
console.log(desc[0]);
const item = document.getElementsByClassName("item")
console.log(item[0]);

// 3)getElementsByTagName

const paragraphs = document.getElementsByTagName("p");
document.getElementsByTagName("p");
console.log(paragraphs);
console.log(paragraphs[0]);

// 4)querySelector (Most Used 🔥)

document.querySelector("h1")       // first match
document.querySelectorAll("h1")    // NodeList

const title = document.querySelector("#title");
console.log(title);
const btn = document.querySelector("button"); // tag
console.log(btn);
const el = document.querySelector("#title"); // id
console.log(el);
const el2 = document.querySelector(".desc"); // class
console.log(el2);

// 5) querySelectorAll

const items = document.querySelectorAll(".item");
items.forEach(item => {
  console.log(item.textContent);
});
// Or,
const all = document.querySelectorAll("p");
all.forEach(p => console.log(p));

/*
👉 Best Practice: Use querySelector / querySelectorAll
i) querySelectorAll → static list
ii) getElementsByClassName → live list (auto-updates)
*/

/*
b) Changing Content
*/

// 1) textContent
title.textContent = "New Title"; // safe text

// 2) innerText
title.innerText = "Visible Text Only";

// 3) innerHTML ⚠️ (Powerful but risky)
title.innerHTML = "<span>Styled Title</span>";
title.innerHTML = "<span>New</span>"; // HTML injection
//👉 Avoid innerHTML with user input (XSS risk)
// ⚠️ Use textContent when possible (security)

/* Changing Content:(querySelector, innerHTML, textContent) */

/* c) Changing Attributes */

const link = document.querySelector("a");
// Get attribute
console.log(link.getAttribute("href"));
// Set attribute
link.setAttribute("href", "https://google.com");
// Remove attribute
link.removeAttribute("target");


// d) Changing Styles Elements: 
        // d.1) Inline:
const box = document.querySelector(".box");
box.style.color = "red";
box.style.backgroundColor = "black";
box.style.fontSize = "30px";

const title = document.querySelector(".title");
title.style.color = "red";
tittle.style.backgroundColor = "black";
title.style.fontSize = "30px";
// 👉 But better approach:

        // d.2) Using Classes (Recommended ✅):
box.classList.add("active");
title.classList.add("active");
box.classList.remove("hidden");
title.classList.remove("active");
box.classList.toggle("dark");
title.classList.toggle("active");

// e) Creating & Adding Elements
    // e.1) Create Elements
const newDiv = document.createElement("div");
newDiv.textContent = "I am new!";
   // e.2) Append to DOM
document.body.appendChild(newDiv);
      // Or,
const newDiv = document.createElement("div");
newDiv.textContent = "I am new!";
document.body.appendChild(newDiv);

   // e.3) Append in Specific Place(📌 Insert in specific place)
const container = document.querySelector("#container");
container.append(newDiv);

parent.appendChild(child);     // end
parent.prepend(child);         // start
element.before(newNode);
element.after(newNode);

// f) Removing Elements
newDiv.remove(); // direct remove
// Or,
container.removeChild(newDiv);
parent.removeChild(child);

// Or,
const item = document.querySelector(".item");
item.remove();


// g) Traversing the DOM (Navigation)

const child = document.querySelector(".child");

child.parentElement
const parent = title.parentElement;

child.children
const children = parent.children;

child.firstElementChild
const firstChild = parent.firstElementChild;

child.nextElementSibling
const next = title.nextElementSibling;

child.previousElementSibling


// h) Event Handling (Very Important 🔥)
   // h.1) Add Event Listener
title.addEventListener("click", () => {
  alert("Title clicked!");
});

const btn = document.querySelector("button");
btn.addEventListener("click", () => {
  alert("Clicked!");
});

    // h.2) Event Object
btn.addEventListener("click", (e) => {
  console.log(e.target);
});
/* Event Types / Common Events: click, input, mouseover, keydown, submit */

// i) Forms & Input Handling
/*
<input type="text" id="name" />
<button id="btn">Submit</button>
*/
const input = document.getElementById("name");
const btn = document.getElementById("btn");
btn.addEventListener("click", () => {
  console.log(input.value);
});

/*
<form id="form">
  <input type="text" id="input" />
  <button type="submit">Submit</button>
</form>
*/
const form = document.querySelector("#form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const value = document.querySelector("#input").value;
  console.log(value);
});


// j) Event Delegation (Advanced ):-Instead of adding event to each child:
document.querySelector("#list").addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    console.log("Clicked:", e.target.textContent);
  }
}); /*👉 Efficient for dynamic elements (Used In: Chat apps, Dynamic lists, Performance optimization) */


// k) DOM Lifecycle (Important Concept)

document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM fully loaded");
}); /** 👉 Ensures DOM is ready before JS runs */