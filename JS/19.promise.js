// const promiseone = new Promise(function(resolve,reject){
//     setTimeout(function(){
//         console.log("promise is created")
//         resolve() ; 
//     },1000)
    
    
// })

// promiseone.then(function(){
//     console.log("promise 1 is resolved")
// })



// new Promise(function(resolve,reject){
//     setTimeout(function(){
//         console.log("promise 2 is created") 
//         resolve() ;
//     },1000)
// }).then(function(){
//     console.log("promise 2 is resolved")
// })


// const promisethree = new Promise(function(resolve,reject){

//     const flag = false ;
//     setTimeout(function(){
//         console.log("promise 3 is created") 
//     },1000)
    
//     if(flag){
//         resolve() ;
//     }
//     else{
//         reject() ;
//     }
// })

// promisethree.then(function(){
//     console.log("promise 3 is resolved")
// }).then(function(){
//     console.log("promise 3 is resolved")
// }).catch(function(){
//     console.log("promise 3 is rejected")
// })


// const promise4 = new Promise(function(resolve,reject){
//     setTimeout(function(){
//         console.log("promise 4 is created") 
//         resolve({username:"sachin",Rollno:"12345"}) ;
//     },1000)
// })
// .then(function(data){
//     console.log(data);
//     return data.username ;
// })
// .then(function(username){
//     console.log("promise 4 is resolved with username:", username)
// })
// .catch(function(error){
//     console.log("promise 4 is rejected with error:", error)
// })


const promise5 = new Promise(function(resolve,reject){
    setTimeout(function(){
        let error= false      ;

        if(!error){
            resolve({username:"sachin",Rollno:"12345"}) ;
        }
        else{
            reject("Error occurred while resolving promise 5") ;
        }
    },1000)
})


async function consumepromise5(){
    try {
        const response = await promise5
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}

consumepromise5()


async function getAllUsers(){
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')

        const data = await response.json()
        console.log(data);
    } catch (error) {
        console.log("E: ", error);
    }
}

getAllUsers()

fetch('https://api.github.com/users/hiteshchoudhary')
.then((response) => {
    return response.json()
})
.then((data) => {
    console.log(data);
})
.catch((error) => console.log(error))
