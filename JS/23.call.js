function setusername(username) {
    this.username = username;
    return this ;
}

function setuser(username,email,rollno){
    setusername.call(this,username);
    this.email = email ;
    this.rollno = rollno ;
}

const user1 = new setuser("sachin", "saachin@gmail.com", "12345");

console.log(user1); 