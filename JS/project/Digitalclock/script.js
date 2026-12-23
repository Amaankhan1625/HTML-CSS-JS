const time = document.getElementById('clock');


setInterval(function(){
    let date = new Date();
   time.innerHTML = date.toLocaleTimeString();
    console.log(date.toLocaleTimeString());
},1000) ;


