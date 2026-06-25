 
 // <!-- Adding " DOM " -->
    let button = document.getElementById("btn");

    // <!-- Adding " Events " -->
    button.addEventListener("click", function() {
      let value = document.getElementById("inputText").value;

      document.getElementById("title").textContent = value;

      // <!-- Adding " Toggle Button(Dark/Light Mode) " -->
      document.body.style.backgroundColor = "black";

    });

    function deletion(){
           let name = document.getElementById("inputText").value = "";
        }