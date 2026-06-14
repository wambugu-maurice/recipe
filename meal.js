const params = new URLSearchParams(window.location.search);
const mealId = params.get("id");

 async function getMeal(){
    const mealUrl = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`)

    if(!mealUrl.ok){
        console.log("meal not found")
    }

    const mealResult = await mealUrl.json();
    meals = mealResult.meals;

    let mealCard = document.querySelector(".mealCard")
    let table = document.createElement("table");
        table.innerHTML = `
                        <th>
                            <tr>
                                <td>Ingredients</td>
                                <td>Measurements</td>
                            </tr>
                        </th>
                        `;
    meals.forEach(item => {
        for(let x = 1; x <  20; x++){
            const ingredients = item[`strIngredient${x}`];
            const measurements = item[`strMeasure${x}`];
            table.innerHTML += `<tr>
                                    <td>${ingredients}</td>
                                    <td>${measurements}</td>
                                </tr>`;}  

            let instructions = document.createElement("P");
            const formatted = item.strInstructions.replace(/\r\n/g, "<br>");
            instructions.innerHTML = `${formatted}`;

            let source = document.createElement("a");
            if (item.strSource) {
            let source = document.createElement("a");
            source.href = item.strSource;
            source.textContent = "Learn More";
            source.target = "_blank";
             mealCard.append(table,instructions,source)  
            }
       
    })} 

 getMeal()