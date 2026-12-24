const dishname = document.querySelector("#dish-input");
const dishbtn = document.querySelector("#dish-btn");
const dishlist = document.querySelector(".recipe-container");




const getdishes = async () => {

    try{
        dishlist.innerHTML = "<p>Loading...</p>";
    const dish = dishname.value.trim();
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${dish}`);

    const data =await response.json();
    
    dishlist.innerHTML = "";
    data.meals.forEach((meal) => {
        const dishdiv = document.createElement("div");
        dishdiv.classList.add("recipe-card");
        dishdiv.innerHTML = `
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
        <h3>${meal.strMeal}</h3>
        <p>${meal.strArea}</p>
        <p>${meal.strCategory}</p>
        `;

        const button = document.createElement("button");
        button.textContent = "View Recipe";
        dishdiv.appendChild(button);
        dishlist.appendChild(dishdiv);
       });
    }
    catch(eror)
    {
        dishlist.innerHTML = "<p>No dishes found. Please try again.</p>";
    }
    
}


dishbtn.addEventListener("click", getdishes);


