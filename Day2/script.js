function showName()
   {
        let name = document.getElementById("nameInput").value;

        if (name === "") 
            {
        document.getElementById("message").textContent = " Please Enter Your Name !";
           } else {
        document.getElementById("message").textContent = /*" Hello, " + name; */ `Hello, ${name} !`;
        
                 }
    }
      
     