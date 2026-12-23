let myhero = ["spiderman", "superman"];

let heroname = {
    spiderman: "Peter Parker",
    superman: "Clark Kent",

    getspiderman: function() {
        console.log(this.spiderman);
    }
}

Object.prototype.hello = function(){
    console.log("these hello method is added to object prototype");
}

heroname.hello();
myhero.hello() ;

