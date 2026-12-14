const number = 400
console.log(number)

const score = new Number(500) ;

console.log(score.toString().length) ;
console.log(score.toFixed(2)) ;

const num1 = 10.50 ;
console.log(num1.toPrecision(2)) ;

// <--------------------------------maths------------------------------------->
console.log(Math.max(1, 2, 3, 4, 5)) ;
console.log(Math.min(1, 2, 3, 4, 5)) ;
console.log(Math.round(10.5)) ;
console.log(Math.floor(10.9)) ;
console.log(Math.ceil(10.1)) ;

console.log(Math.random());
console.log(Math.random() * 100);
console.log(Math.floor(Math.random() * 100)+1);


const mini = 10 ;
const maxi = 100 ;
const random = Math.floor(Math.random() * (maxi - mini + 1)) + mini ;
