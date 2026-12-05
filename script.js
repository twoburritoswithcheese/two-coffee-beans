const category = document.getElementById("menu-filter");
category.addEventListener('change', displayCategory);

const filterBtn = document.getElementById("filterBtn");
filterBtn.addEventListener('click', clearFilter);

const hotBox = document.getElementById("hot-box");
const coldBox = document.getElementById("cold-box");
const pastriesBox = document.getElementById("pastries-box");
const sandwichesBox = document.getElementById("sandwiches-box");

function displayCategory() {
    console.log(category.value);



    switch(category.value) {
        case "hot-drinks":
            hotBox.style.display = "block";
            coldBox.style.display = "none";      
            pastriesBox.style.display = "none";      
            sandwichesBox.style.display = "none";      
            break;
        case "cold-drinks":
            coldBox.style.display = "block";
            hotBox.style.display = "none";
            pastriesBox.style.display = "none"; 
            sandwichesBox.style.display = "none";
            break;
        case "pastries":
            pastriesBox.style.display = "block";
            hotBox.style.display = "none";
            coldBox.style.display = "none";
            sandwichesBox.style.display = "none";
            break;
        case "sandwiches":
            sandwichesBox.style.display = "block";
            hotBox.style.display = "none";
            coldBox.style.display = "none";
            pastriesBox.style.display = "none";
            break;
        default:
            hotBox.style.display = "block";
            coldBox.style.display = "block";      
            pastriesBox.style.display = "block";      
            sandwichesBox.style.display = "block"; 
            break;
    }       
}

function clearFilter() {
    hotBox.style.display = "block";
    coldBox.style.display = "block";      
    pastriesBox.style.display = "block";      
    sandwichesBox.style.display = "block";
    category.value = ""; 
}