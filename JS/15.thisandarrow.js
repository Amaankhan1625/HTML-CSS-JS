console.log(this) ; // In a browser, this will refer to the window object. In Node.js, it will refer to the global object.

const user = {
    name: 'John',
    greet: function() {
        console.log(`Hello, my name is ${this.name}`) ;
        console.log(this) ; // In this context, 'this' refers to the user object.
    }       
}

user.greet() ; // Hello, my name is John
console.log(this) ; // In this context, 'this' refers to the global object (window in browsers, global in Node.js).

const temp = function temp(){
    let name = 'Alice' ;
    console.log(this.name) ; // In this context, 'this' refers to the global object, which does not have a 'name' property. Therefore, it will log 'undefined'.
}

temp() ; // undefined

const temp2 = () => {
    const name = 'Bob' ;
    console.log(this.name) ; // In this context, 'this' refers to the global object, which does not have a 'name' property. Therefore, it will log 'undefined'.
}
temp2() ; // undefined


const user2 = {
  name: "Alex",
  normalGreet: function() {
    console.log(this.name); // "Alex" (this = user)
  },
  arrowGreet: () => {
    console.log(this.name); // undefined (this = outer window/global scope)
  }
};

user2.normalGreet(); // "Alex"
user2.arrowGreet(); // undefined

// This is the most common source of bugs. Normal functions create their own this context based on the caller. Arrow functions do not have their own this; they permanently lock onto the this value of the enclosing scope.



