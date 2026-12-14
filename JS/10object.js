//singleton
//object literals

const mysym = Symbol("key1") ;
const jsuser = {
    name :"Hitesh" ,
    age : 18,
    [mysym] : "mykey1"
}

console.log(jsuser.name)
console.log(jsuser["age"])
console.log(jsuser[mysym])

jsuser.name = "joe" ;

Object.freeze(jsuser) ;

jsuser.name = "adsd" ;

jsuser.greeting = function(){
    console.log("hello world");
}



