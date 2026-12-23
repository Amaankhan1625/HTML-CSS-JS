// const user1 = {
//     username : "sachin",
//     Rollno : "12345"
// }

// const user2 ={
//     username : "rahul",
//     Rollno : "67890"
// }

// console.log(user1.username);
// console.log(user2.username);

function userDetails(username,rollno){
    this.username = username;
    this.Rollno = rollno ;

    return this ;
}

const user01 = userDetails("sachin", "12345");
const user02 = userDetails("rahul", "67890");

console.log(user01.username);

const user1 = new userDetails("sachin", "12345");
const user2 = new userDetails("rahul", "67890");

console.log(user1.username);
console.log(user2.username);
