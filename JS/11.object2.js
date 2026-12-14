// Non-singleton object (Object Literal)
const tinderUser1 = {};
console.log(tinderUser1); // Output: {}

// Singleton object (Object Constructor)
const tinderUser2 = new Object();
console.log(tinderUser2); // Output: {}

const target = {a:1,b:2} ;
const source = {b:4,c:5} ;

const returnedTarget = Object.assign(target,source) ;
console.log(target) ;


//object destructring

const course = {
    coursename : "js",
    price : 999,
    courseInstructor : "hitesh"
}

const {coursename,price,courseInstructor} = course ;
console.log(coursename) ;
console.log(price) ;
console.log(courseInstructor) ;