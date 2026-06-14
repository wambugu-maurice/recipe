

let mealInput = document.getElementById("mealInput");
let input = document.getElementById("input");

let inputId = "";

mealInput.onclick = function(){
    inputId = input.value;

    async function getRecipe(params) {
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${inputId}`);
        if(!response.ok){
            console.log("Food not found")
        }

        const recipe = await response.json()
        let meals = recipe.meals

        let card = document.querySelector(".card");
        card.innerHTML = "";
        meals.forEach(meal => {  
            card.innerHTML += ` 
                                <a href="meal.html?id=${meal.idMeal}" target="_blank">
                                <div class="wrapper">
                                    <img src="${meal.strMealThumb}"/>
                                    <h2>${meal.strMeal}</h2>
                                </div>
                                </a>`; 

        })} 
        catch (error) {
        console.log(error)
        
    }};
    input.value = "";

getRecipe()
}



console.log(inputId)

