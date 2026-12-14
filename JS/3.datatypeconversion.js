
// Any data type to number
let a  = "33";
let b = Number(a);
console.log(b); // 33


// "33" -> 33
// "33abc" ->NaN
// "true" -> 1
// "null" ->0
// "undefined" -> NaN

//Any data type to string
let c = 33;
let d = String(c);
console.log(d); // "33"

// 33 ->"33"
// false -> "false"
// null -> "null"
// undefined -> "undefined"



//any data type to boolean
let e = 0;
let f = Boolean(e);
console.log(f); // false

// 0 -> false
// 1 -> true
// "dwa" -> true
// 23 -> true
// null -> false
// undefined -> false


//operations

let value1 = "5";
let negvalue1 = -value1;
console.log(negvalue1); // -5

console.log(2+2); // 4
console.log("2" + 2); // "22"
console.log("2" + "2"); // "22"
console.log(1 + 2 + "2"); // 32***
console.log("2" - 2); // 0 

console.log(2*2);
console.log("2" * 2); // 4
console.log("2" / 2);

console.log(+true); // 1
console.log(+false);


