
function checkAge() {
  let age = document.getElementById("ageInput").value;

  if (age >= 18) {
    document.getElementById("result").textContent = "You are Adult";
  } else {
    document.getElementById("result").textContent = "You are Minor";
  }
}