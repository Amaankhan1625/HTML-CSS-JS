const randomcolor = function(){
    const hex = "0123456789ABCDEF"
    let color = "#"

    for (let i = 0; i < 6; i++) {
        color += hex[Math.floor(Math.random() * 16)]
    }
    return color;
};


    let intervalId

    const changecolor = function(){

       if(!intervalId) {
                intervalId = setInterval(function() {
                    document.body.style.backgroundColor = randomcolor();
                }, 1000);
            }

        
    }

    const stopcolor = function(){
        clearInterval(intervalId);
        intervalId = null;
    }


    document.querySelector("#start").addEventListener("click", changecolor);
    document.querySelector("#stop").addEventListener("click", stopcolor);

