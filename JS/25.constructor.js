class user{
    constructor(username,email,password){
        this.username = username ;
        this.email = email ;
        this.password = password ;
    }

    encryptpass(){
        return `${this.password} is encrypted` ;
    }
    changeusername(){
        return `${this.username.toLowerCase()} is changed` ;
    }
}



function User (username,email,password){

        this.username = username ;
        this.email = email ;
        this.password = password ;



    this.encryptpass2 = function(){
        console.log( `${this.password} is encrypted`) ;
    }
   this.changeusername2 = function(){
        console.log( `${this.username.toLowerCase()} is changed` ) ;
    }

    return this ;
}

const user1 = new user("sachin","sachin@gmail.com","password123");
const user2 = new User("rohan","rohan@gmail.com","password456") ;

console.log(user1);
console.log(user2);

console.log(user1.encryptpass());
console.log(user1.changeusername());

user2.encryptpass2();
user2.changeusername2();


INHERITANCE

class Userr {
    constructor(username){
        this.username = username ;
    }

    logme()
    {
        console.log(`${this.username} is logged in`) ;
    }
}

class Teacher extends Userr{
    constructor(username,subject){
        super(username) ;
        this.subject = subject ;
    }

    addcourse(){
        console.log(`${this.username} is teaching ${this.subject}`) ;
    }

}

const teacher1 = new Teacher("sachin","maths") ;
teacher1.logme();
teacher1.addcourse() ;

const principal1 = new Userr("rohan") ;
principal1.logme() ;


