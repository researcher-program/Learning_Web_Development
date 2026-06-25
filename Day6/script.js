
/*
MINI PRACTICE
*/

function multiplier(x) {
  return function(y) {
    return x * y;
  };
}
/*
But,
let double = multiplier(3);
let double = multiplier(); // NaN
let double = multiplier(0);
let double = multiplier(1);
*/
let double = multiplier(2);

console.log(double(5)); // 10
// console.log(double(6)); // 12
// console.log(double()); // NaN


function  quadruple(x) {
  return function(y) {
    return x * y;
  };
}
let  quadruple =  quadrupler(2);
console.log( quadruple(5)); // ?


function  triple(x) {
  return function(y) {
    return x * y;
  };
}
let triple = tripler(2);
console.log(triple(5)); // ?