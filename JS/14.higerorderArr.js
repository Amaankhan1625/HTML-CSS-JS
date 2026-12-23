const arr = [1,2,3,4,5] ;

const num = arr.forEach((num) =>{
    return num ;
})

console.log(num) ; // undefined
// The forEach method does not return a new array or any value. It simply executes the provided function once for each array element. Therefore, the variable 'num' will be undefined. If you want to create a new array based on the original array, you can use the map method instead:

const newArr = arr.map((num) => {
    return num * 2 ;
})

const newArr2 = arr.map(num => num * 2) ; // using arrow function without braces and return statement
console.log(newArr) ; // [2, 4, 6, 8, 10]
console.log(newArr2) ; // [2, 4, 6, 8, 10]

const newArr3 = arr.filter(num => num % 2 === 0) ; // using filter method to get even numbers
console.log(newArr3) ; // [2, 4]

const newArr4 = arr.reduce((accumulator, currentValue) => {
    return accumulator + currentValue ;
}, 0) ; // using reduce method to get the sum of all numbers
console.log(newArr4) ; // 15