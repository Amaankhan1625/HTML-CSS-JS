//IIFE - Immediately Invoked Function Expression

function add(a, b) {
    console.log(a + b);
}

(function multiply(a, b) {
    console.log(a * b);
})(5, 10); 

( (a, b)=> {
    console.log(a - b);
})(5, 10); 

//(function)(execution)