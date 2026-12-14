const mcdonalds = ["burger", "fries", "nuggets", "soda"];
const kfc = ["chicken", "fries", "coleslaw"];

// mcdonalds.push(kfc); 
// console.log(mcdonalds); // [burger, fries, nuggets, soda, [chicken, fries, coleslaw]]

// mcdonalds.pop();

// mcdonalds.push(...kfc);
// console.log(mcdonalds); // [burger, fries, nuggets, soda,chicken, fries, coleslaw]

const newarray = mcdonalds.concat(kfc);
console.log(newarray); // [burger, fries, nuggets, soda,chicken, fries, coleslaw]

const array = [1,2,3,4,[5,6,[7,8],9]] ;

const new_array = array.flat(7);
console.log(new_array) ;

console.log(Array.isArray(array)); // true
console.log(Array.from("Hello")); // ["H", "e", "l", "l", "o"]