const c = 10 ;

var a = 20 ;

let b = 30 ;

//change value
//c = 30 ;  // const value cant changed
a = 2 ;
b = 3 ;

console.log(a , b , c) ;


//change datatype
//c = "c" ;  // const value cant changed
a = "a" ;
b = "b" ;

console.log(a , b , c) ;

// prefer not to use var, use let and const instead. beacause of block scope and functional scope issues.

// In JavaScript, the primary difference between let and var is scoping: let is block-scoped (limited to the nearest {}), while var is function-scoped (accessible anywhere inside the enclosing function).