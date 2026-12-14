//  stack(primitive)  =>  stack(Non-primitive[object, array, function])

let name = "John Doe";

let fullName = name; // copy value of name to fullName

console.log(name); // John Doe
console.log(fullName); // John Doe

fullname = "Jane Doe"; // change value of fullName

console.log(name);
console.log(fullName); // John Doe, Jane Doe

let person = {
    name: "John Doe",
    age: 30,
};

let anotherPerson = person; // copy reference of person to anotherPerson

console.log(person);
console.log(anotherPerson);

anotherPerson.name = "Jane Doe"; // change value of name in anotherPerson

console.log(person.name);
console.log(anotherPerson.name); // John Doe, Jane Doe