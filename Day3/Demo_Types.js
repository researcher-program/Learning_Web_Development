
/*
 1. Variables(Store Data): 
 */

 let name = "Arafat";
const age = 20;
// "let" → value can change
// "const" → value cannot change

/* Variable => 3 types of Variables { const[not changeable],let[more useable in js] and var[it's better not to use] } 
  Basically,
    "Variable" is 2 types { let and var }; "Const" is not a variable ,
      it's a " constant " . 
 Variable Define{ var, let, const }

Prefer to not use of " var --Variable " ,because of in issues in "block and functional scope" . "Use strict!";Treat all JS code as newer version.
*/

const accountId = 15344
accountId = 2 //not allowed for constant,because it's not changeable.
let accountEmail = " arafatgmail.com "
accountEmail = " arfangmail.com "
var accountPassword = " 1545645 "
accountPassword = " 1545 "
accountCity = "Demra"
accountCity = " Dhaka "

console.log(accountId); //It's used to "Execute" this program.
console.log("Arafat");
/*
console.log(3
     +
     3);

// Please stay out of this kind of code,because of  readability should be high.
*/
 let accountState; //Undefined
console.table( [ accountEmail, accountPassword, accountCity, accountState ] );

/*
2. Data Types:
*/

let text = "Hello";     // String
let num = 10;          // Number
let isTrue = true;     // Boolean

let name = " Arafat " // string type
let age = 26 // number 
let IsloggedIn = false // boolean type
let valueInNumber = Number

console.log("Arafat");

/*
1.bigint ; 
2.string => single quote {''} / {" "} double quote ;
3.boolean =>true/false ; 
4.null => standalone value ; 
5.undefined ; 
6.symbol => Unique ; 
7. number => 2 to power 53+ ; 
8.object. 
*/
/* 
    2.1) Finding Data Types:

console.log(typeof "arafat"); //string
console.log(typeof age); //number
console.log(typeof null); //object
console.log(typeof undefined); //undefined

let score = "33"
console.log(typeof score);
console.log(typeof(score));

*/

/*
alert( 3 + 3)

we are using node.js,not browser,that's why,node.js has not run as an "alert" command,but it fully accessible in browser ,but which isn't mean by  it can't use in node.js this "alert" command,but it use but, different way/syntax therefore can't run on nodejs.
*/



/*
  2.2) DateType Conversion:   
             It means convert into data ,like: number --{convert}-->string,etc.

let score = "33abd" //NaN => Not a Number
 console.log(typeof score);
console.log(typeof(score)); //As a methods inside of "Parenthesis / Parentheses ==> ( )"

let valueInNumber = Number(score)
console.log(typeof valueInNumber);
console.log(typeof (valueInNumber));
*/
/*
let score1 = null //0
console.log(typeof score1);
console.log(typeof(score1));

let valueInNumber1 = Number(score1)
console.log(typeof valueInNumber1);
console.log(typeof (valueInNumber1));

let score2 = undefined //NaN => Not a Number
console.log(typeof score2);
console.log(typeof(score2));

let valueInNumber2 = Number(score2)
console.log(typeof valueInNumber2);
console.log(typeof valueInNumber2);

let score3 = True // True=1 / False=0
console.log(typeof score3);
console.log(typeof(score3));

let valueInNumber3 = Number(score3)
console.log(typeof valueInNumber3);
console.log(typeof valueInNumber3);

let score4 = "Arafat" //NaN => Not a Number
console.log(typeof score4);
console.log(typeof(score4));

let valueInNumber4 = Number(score4)
console.log(typeof valueInNumber4);
console.log(typeof valueInNumber4);

33 ==> 33{ Number};
"33"==>String;
3sfd==>NaN{Not a Number};
"3sfd"==>NaN{Not a Number};
True=1 / False=0

let isLoggedIn =1 // Output given is "True"
let isLoggedIn ="" // Output given is "False"
let isLoggedIn =" Arafat" // Output given is "True"

let booleanIsLoggedIn = Boolean(isLoggedIn )
console.log(booleanIsLoggedIn);

let someNumber = 33
let stringNumber = String(someNumber)
console.log(stringNumber); //output ==>33
console.log(typeof stringNumber); //convert into string
*/

// 2.3) Comparison Of Data Types
// 2.4) Data Types Summary


/*
3. Operators:
*/

let value=3
let negValue =-value
 console.log(negValue);

    // Normal Type Operation:
console.log(2+2);
console.log(2-2);
console.log(2*2);
console.log(2**2);
console.log(2**3); 
       //  "**" ==> power
console.log(2/2);
console.log(2%2); 

console.log(2 + 2); // 4
console.log(5 - 2); // 3
console.log(2 * 3); // 6
console.log(6 / 2); // 3

//But it's important...

let str1 ="Hello" 
let str2 =" Arafat"
let str3 = str1 + str2
console.log(str3);

 
// Complex Situation :

console.log("1"+2);
console.log(1+"2");
console.log("1"+2+2);
console.log(1+"2"+3);
console.log(1+2+"3");
console.log(2+3*4/5%6);
 // ==>((((2+3)*4)/5)%6)

console.log(true);
//==>true
console.log(+true);
//==>1
// console.log(true+);
//==>Error
console.log(+ "");
//==>"+"=1;=""=>0

/* 
Lame Type Code:

let num1,num2,num3
num1=num2=num3=2+2
*/

let gameCounter=100
// ++gameCounter;
gameCounter++;
console.log(gameCounter);

// Output : same.

// >=>  ++gameCounter / gameCounter++ =>101{Output}



/*
If you want to learn more about in "Prefix-Postfix",get the search ==> Prefix-Postfix :

link:
1. ECMA:https://tc39.es/ecma262/2023/#sec-notational-conventions

2.MDN:https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Increment

3.W3school:https://www.w3schools.com/java/java_operators.asp
*/


/*
4. Conditions (Decision Making):
*/

let age = 18;

if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}

/*
5. Loops (Repeat Work):
*/

for (let i = 1; i <= 5; i++) {
  console.log(i);
}

/*
6. Functions (Reusable Code):
*/

function greet(name) {
  console.log("Hello " + name);
}

greet("Arafat");


/*
                            FUNCTION :
*/

/*
        // This is not a Function Definition or Syntax/Structure:

console.log("A");
console.log("R");
console.log("A");
console.log("F");
console.log("A");
console.log("T");
console.log("H");
console.log("E");
*/

/*
                        Basic Of Functions:
            //Function's Definitions:
            Type :- 01
function sayMyName() 
{
 console.log("A");
 console.log("R");
 console.log("A");
 console.log("F");
 console.log("A");
 console.log("T");
 console.log("H");
 console.log("E");
}
// sayMyName ==> //This is function's "reference",

sayMyName() // when "()" this function sign means "execute".
*/
// Now,Real Function's Basics Structure : 
                // Type :- 02
function addTwoNum(num1,num2) {
    // console.log(num1+num2);
}
// addTwoNum() //Output: NaN
addTwoNum(3,4) // OutPut: 7
// addTwoNum(3,"4") // What if? ==>34,because "4" is a string that's why js think 3 is also string,that how become =>34


// addTwoNum(3,"a") // What if? ==>3a,because "a" is a string that's why js think 3 is also string,that how become =>3a


// addTwoNum(3,null) // What if? ==>3
/*
Difference about "Parameters" and "Arguments" : 

function addTwoNum2(num1,num2) ==> (num1,num2)--> Parameters
addTwoNum2(3,4) ==>(3,4)--> Arguments
*/

/*
                            //  Type :- 03
function addTwoNum2(num1,num2) {
    console.log(num1+num2);
}
addTwoNum2(3,4)

function addTwoNum3(num1,num2) {
    console.log(num1+num2);
}
addTwoNum3(3,"4","a")

function addTwoNum4(num1,num2) {
    console.log(num1+num2);
}
addTwoNum4(3,null)

function addTwoNum5(num1,num2) {
    console.log(num1+num2);
}
*/
        //Store In Variables:
                   //  Type :- 04
const result1 = addTwoNum5(3,45)
console.log("Result: ",result1); //undefined
                    
                        //  Type :- 05
function addTwoNum6(num1,num2) {
    // Not print anythings because not execute "console.log"
    // but,if i do "console.log" then what?
    let result2 = num1+num2
    console.log("Arafat");
    return result2
    // console.log("Arafat");
    
    // console.log("Arafat"); //The answar is :not print/execute this "console.log", because,"return" পরে কিছু লিখলে তা কখনোই "print" হয় না,"return"এর উপরে  "console.log" থাকলে "print" হয় না।
    
}
const result2 = addTwoNum5(3,5)
console.log("Result: ",result2);
/*
// Extra : copy on "result2"
                        //  Type :- 06
function addTwoNum6(num1,num2) {
    
    let result3 = num1+num2
    console.log("Arafat");
    return result3
    // console.log("Arafat");   
}
const result3 = addTwoNum5(3,5)
console.log("Result: ",result3);
*/

                //  Type :- 07
function addTwoNum7(num1,num2) {
    let result4 = num1+num2
    return result4
    // console.log("arafat"); 
} 
                        // Type :- 08
const result5 = addTwoNum7(3,45)
console.log("Result: ",result5);

                //  Type :- 09
function addTwoNum8(num1,num2) {
    let result6 = num1+num2
    console.log("arafat");
    return result6
    
    
}
            //  Type :- 10
const result7 = addTwoNum8(3,45)
console.log("Result: ",result7);

                //  Type :- 11
function addTwoNum9(num1,num2) {
    // let result8 = num1+num2
    // console.log("arafat");
    // return result8
    return num1+num2
}
const result8 = addTwoNum9(3,45)
console.log("Result: ",result8);
/*
                //  Type :- 12
function loginUserMessage(username) {
    return ` ${username} Just Logged In.`
    
}

// loginUserMessage()
// loginUserMessage("Arafat")
// console.log(loginUserMessage("")); //no change
// console.log(loginUserMessage()); //undefined
// console.log(loginUserMessage("Arafat"));
*/

/*
                //  Type :- 13
function loginUserMessage1(username1) {
    if (username1===undefined) {
        console.log("Please Enter Your UserName");
        return
    return ` ${username1} Just Logged In.`
    }
    return ` ${username1} Just Logged In.`
    
}
// loginUserMessage1()
// loginUserMessage1("Arafat")
// console.log(loginUserMessage1("Arafat"));
// console.log(loginUserMessage1(""));
console.log(loginUserMessage1());
*/
/*
                //  Type :- 14 : Same Output:Type :-13
function loginUserMessage1(username1) {
    if (!username1) {
        console.log("Please Enter Your UserName");
        return
        
    }
    return ` ${username1} Just Logged In.`
    
}
// loginUserMessage1()
// loginUserMessage1("Arafat")
// console.log(loginUserMessage1("Arafat"));
// console.log(loginUserMessage1(""));
console.log(loginUserMessage1());

//  ("") ==> Empty String /(undefined)==> False Value.
*/
                         //  Type :- 15
function loginUserMessage2(username2="Samy") {
     if (!username2) {
        console.log("Please Enter Your UserName");
        return
     }
    return ` ${username2} Just Logged In.`
    
}
// loginUserMessage()
// loginUserMessage("Arafat")
// console.log(loginUserMessage2());

/*
                            //  Type :- 16
function loginUserMessage2(username2="Samy") {
     if (!username2) {
        console.log("Please Enter Your UserName");
        return
     }
    return ` ${username2} Just Logged In.`
    
}
// loginUserMessage()
// loginUserMessage("Arafat")
// console.log(loginUserMessage2());
console.log(loginUserMessage2("Arafat")); // override "Samy"

*/
                    //  Type :- 17

function calculateCartPrice(num1) {
    return num1 
}
console.log(calculateCartPrice(2));
/*
                Type :- 18
If ,
console.log(calculateCartPrice(200,400,53545,453,2425));
Then What ?
The Answar Is:
restOperator{...} / spreadOperator.
*/
function calculateCartPrice(...num2) {
    return num2 
}
console.log(calculateCartPrice(200,400,53545,453,2425));

            //  Type :- 19
function calculateCartPrice(val1,val2,...num3) {
    return num3 
}
console.log(calculateCartPrice(200,400,53545,453,2425));
/*
            Type :- 20
                         //Objects:

const user = {
    userName: "Arafat",
    price:164
}
*/
function handleObject(anyobject) {
console.log(`UserName is ${anyoject.userName} and price is ${anyoject.price}`);
}
handleObject(user)


/*
            Type :- 21

const user = {
    userName: "Arafat",
    prices:164 //if I replaces as "price" in "prices".....",handleObject(user) " // undefined
}
*/
function handleObject(anyobject) {
console.log(`UserName is ${anyoject.userName} and price is ${anyoject.price}`);
}
handleObject(user) // undefined

        //  Type :- 22 :Same OutPut:Type:-21
handleObject({
    userName:"sam",
    price:356
})
            //  Type :- 23
                        //   Arrays:
const myNewArray = [200,400,100,544]
function returnSecondValue(getArray) {
    return getArray[1]
}
console.log(returnSecondValue(myNewArray));
// Or,
console.log(returnSecondValue([
    200,400,100,544 //same output
])); // Override "myNewArray"


/*
 7. Extra Info: 
*/
// 7.1) Array
// 7.2) 
// 7.3) Data Time
// 7.4) Hoisting
// 7.5) Memory
// 7.6) Number
// 7.7) Objects
// 7.8) Scope
// 7.9) String



/*

                  Actually,Older "js" had not "Array,class,module" but Newer "js" have had this.
                This new Js has to refer as:
                                        "use Strict"; 
//Treat all js code as newer version.
*/