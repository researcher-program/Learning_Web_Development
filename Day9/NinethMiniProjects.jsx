
/*
Creating a " Counter Mini App "
*/

import React, { useState  } from "react";

function App() {
    const [count, setCount] = useState(0);

    return(
        /*
        <>
        <h1>
            Counter: {count}
        </h1>

        <button onClick={() => setCount (count + 1)}>
            Increment(+)
        </button>

        <button onClick={() => setCount (count - 1)}>
            Decrement(-)
        </button>

        <button onClick={() => setCount (0)}>
            Reset(0)
        </button>
        </>
        */
       <div style={{textAlign: "center", marginTop:"50px"}}>
       <h1>
            Counter: {count}
        </h1>

        <button onClick={() => setCount (count + 1)}>
            Increment(+)
        </button>

        <button onClick={() => setCount (count - 1)}>
            Decrement(-)
        </button>

        <button onClick={() => setCount (0)}>
            Reset(0)
        </button>
       </div>
    );
}

export default App;