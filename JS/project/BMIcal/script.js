const forms= document.querySelector('form');

forms.addEventListener('submit', function(e){
    e.preventDefault();
    const weight = parseInt(document.querySelector('#weight').value);
    const height = parseInt(document.querySelector('#height').value);
    const result = document.querySelector('#result');

    if(weight === '' || isNaN(weight) || weight <= 0){
        result.innerHTML = 'Please provide a valid weight';
        return;
    }
    else if(height === '' || isNaN(height) || height <= 0){
        result.innerHTML = 'Please provide a valid height';
        return;
    }
    else{
        const bmi = (weight / ((height * height)/10000)).toFixed(2);
        result.innerHTML = `Your BMI is: ${bmi}`;
        
    }
   
})
