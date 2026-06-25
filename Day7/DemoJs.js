/*
1. Callback Example 
*/
/*
console.log("Start");
setTimeout(() => {
  console.log("After 2 seconds");
}, 2000);
console.log("End");
*/
/*
Output:

-> Start  
-> End  
-> After 2 seconds

** Notice JS didn’t wait for the timer **
*/

/*
2. Promises (Modern Approach)
*/

let promise = new Promise((resolve, reject) => {
  let success = true;
  
  if(success) resolve("Task Done");
  else reject("Task Failed");
});

promise.then((msg) => console.log(msg))
       .catch((err) => console.log(err));

/*
3. Async/Await (Clean Syntax)
*/

async function fetchData() {
  try {
    let res = await fetch("https://jsonplaceholder.typicode.com/users");
    let data = await res.json();
    console.log(data);
  } catch (err) {
    console.log(err);
  }
}

fetchData();