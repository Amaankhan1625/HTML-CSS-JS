function multiplyby5(num){
    return num * 5;
}

multiplyby5.power = 2 ;

console.log(multiplyby5(3)); // Output: 15
console.log(multiplyby5.power); // Output: 2
console.log(multiplyby5.prototype); // Output: multiplyby5


function createuser(username,rollno){
    this.username = username;
    this.rollno = rollno ;
}

createuser.prototype.getusername = function(){
    return this.username ;
}

const user1 = new createuser("sachin", "12345");
console.log(user1.getusername()); // Output: sachin

const user2 = new createuser("rahul", "67890");
console.log(user2.getusername()); // Output: rahul

/*

Here's what happens behind the scenes when the new keyword is used:

A new object is created: The new keyword initiates the creation of a new JavaScript object.

A prototype is linked: The newly created object gets linked to the prototype property of the constructor function. This means that it has access to properties and methods defined on the constructor's prototype.

The constructor is called: The constructor function is called with the specified arguments and this is bound to the newly created object. If no explicit return value is specified from the constructor, JavaScript assumes this, the newly created object, to be the intended return value.

The new object is returned: After the constructor function has been called, if it doesn't return a non-primitive value (object, array, function, etc.), the newly created object is returned.

*/