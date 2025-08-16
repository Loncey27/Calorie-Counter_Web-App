const entries = [];
const form = document.getElementById('form');
form.addEventListener('submit', function addEntry(event) {
    event.preventDefault();
    //capture user inputs
    const dayInput = document.getElementById('day').value;
    const mealInput = document.getElementById('meal').value;
    const foodItemInput = document.getElementById('foodItem').value;
    const calorieInput = document.getElementById('calorie').value;
    //store input as object
    const newEntry = {
        day: dayInput,
        meal: mealInput,
        foodItem: foodItemInput,
        calorie: Number(calorieInput)
    };
    //add created object into the array
    entries.push(newEntry);

    displayEntries(); //call function to display items
    form.reset(); //clears the input fields after every entry is added
});

//display entries
function displayEntries() {
    const ul = document.getElementById('itemsList');
    ul.innerHTML = ''; //empties the list, prevents duplication
    entries.forEach(entry => {
        const list = document.createElement('li');
        list.innerText = `${entry.day} - ${entry.meal} - ${entry.foodItem} - ${entry.calorie}`;
        ul.appendChild(list);
    });
};
const totalCalories = entries.reduce((total, entry) => {
    return total + entry.calorie
})