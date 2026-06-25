

/*
1. Creating Your First Component :
*/
// import {  } from "module";

import { React  } from "react";

/*
function App() {
    return(
        <div>
            <h1>
            Hello React | Arafat
            </h1>
        </div>
    );  
}

export default App;
*/

function App() {
    return(
        <>
            <h1>
            Hello React | Arafat
            </h1>
        </> // Same!
    );  
}

export default App;

/*
2. JSX (HTML + JS):{HTML but is JavaScript under the hood}
*/

const name = "Arafat";
/*
function App() {
    return <h1>
        Hello, {name}
    </h1>;
}
*/

function App() {
    return(<>
    <h1>
        Hello, {name}
    </h1>; // Same !
    </>
    );
}
