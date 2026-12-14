function sayMyName(){
    console.log("My name is Satya");
}

sayMyName();

function addtwoNumbers(num1, num2){
    return num1 + num2;
}

let result = addtwoNumbers(5, 10);
console.log(result);

function calculate(num1)
{
    console.log(num1);
}

function calulate2(...num1)
{
   return num1
}

console.log(calulate2(1, 2, 3, 4, 5, 6, 7, 8, 9, 10));

const user = {
    username:"joe",
    age:18
}

function handleObject(obj){
    console.log(`Username is ${obj.username} and age is ${obj.age}`);
}

handleObject(user);
