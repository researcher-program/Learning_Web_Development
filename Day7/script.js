
    document.getElementById("loadBtn").addEventListener("click", async () => {
  let res = await fetch("https://jsonplaceholder.typicode.com/users");
  let users = await res.json();

  let list = document.getElementById("userList");
  list.innerHTML = "";

  users.forEach(user => {
    let li = document.createElement("li");
    li.textContent = user.name;
    list.appendChild(li);
  });
});