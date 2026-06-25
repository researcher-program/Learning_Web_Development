
// ➕ Create Elements Dynamically

let li = document.createElement("li");

// 🧷 Add Content

li.textContent = "New Task";

// 📌 Append to Page

document.getElementById("list").appendChild(li);

// ❌ Remove Elements

li.remove();