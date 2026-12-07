const menuItems = [
    {
        type: "hot-drinks",
        description: "Hot Brewed Coffee. Made fresh every morning.",
        price: "$1.79",
        image: "hot_coffee_1.jpeg" 
    },
    {
        type: "hot-drinks",
        description: "Hot Caffe Latte. Balanced with steamed milk and light layer of foam.",
        price: "$3.49",
        image: "hot_coffee_2.jpeg" 
    },
    {
        type: "hot-drinks",
        description: "Hot Cappuccino. Dark, rich espresso under a smoothed and stretched layer of thick milk foam.",
        price: "$3.49",
        image: "hot_coffee_3.jpeg" 
    },
    {
        type: "hot-drinks",
        description: "Hot Caffe Mocha. Espresso combined with bittersweet mocha sauce and steamed milk.",
        price: "$2.79",
        image: "hot_coffee_4.jpeg" 
    },
    {
        type: "cold-drinks",
        description: "Cold Brew, made from our custom blend of beans.",
        price: "$1.79",
        image: "cold_coffee_1.jpeg"
    },
    {
        type: "cold-drinks",
        description: "Vanilla Cold Brew. Our special blend of brew coffee accented with sweet vanilla cream.",
        price: "$3.49",
        image: "cold_coffee_2.jpeg"
    },
    {
        type: "cold-drinks",
        description: "Sugar Free Vanilla Cold Brew. Our special brew coffee accented with sugar free vanilla cream. All the same great taste without the extra calories.",
        price: "$3.49",
        image: "cold_coffee_3.jpeg"
    },
    {
        type: "cold-drinks",
        description: "Non-Dairy Salted Caramel Cold Brew. Sweet and savory beverage made with smooth cold brew and non-dairy salted caramel cream.",
        price: "$2.99",
        image: "cold_coffee_4.jpeg"
    },
    {
        type: "pastries",
        description: "Croissant. Butter croissant with soft, flaky layers and brown crust. Baked fresh daily.",
        price: "$1.99",
        image: "pastries_1.jpeg"
    },
    {
        type: "pastries",
        description: "Blueberry Muffin. Golden-brown muffin with juicy blueberries.",
        price: "$2.49",
        image: "pastries_2.jpeg"
    },
    {
        type: "pastries",
        description: "Pumkin Muffin with Cream Cheese.",
        price: "$2.49",
        image: "pastries_3.jpeg"
    },
    {
        type: "pastries",
        description: "Banana Nut Bread. Bananas, walnuts and pecans mixed into a moist, and nutty banana bread.",
        price: "$2.49",
        image: "pastries_4.jpeg"
    },
    {
        type: "sandwiches",
        description: "Crispy Grilled Cheese Sandwich on a sourdough bread.",
        price: "$4.99",
        image: "sandwiches_1.jpeg"
    },
    {
        type: "sandwiches",
        description: "Short Rib Grilled Cheese.",
        price: "$4.99",
        image: "sandwiches_2.jpeg"
    },
    {
        type: "sandwiches",
        description: "Ham & Swiss on our freshly baked baguette.",
        price: "$4.99",
        image: "sandwiches_3.jpeg"
    },
    {
        type: "sandwiches",
        description: "Tomato & Mozzarella on Focaccia.",
        price: "$4.99",
        image: "sandwiches_4.jpeg"
    },
];


// menu filter
const category = document.getElementById("menu-filter");
category.addEventListener('change', listMenuItems);

// clear filter button
const filterBtn = document.getElementById("filter-btn");
filterBtn.addEventListener('click', clearFilter);

document.addEventListener('DOMContentLoaded', listMenuItems);

function listMenuItems() {

    if (category.value) {

        // display filtered items
        const filteredItems = menuItems.filter(item => 
            item.type === category.value);
        displayItems(filteredItems);

    } else {

        // display all items
        displayItems(menuItems)
    }
}


function clearFilter() {
    displayItems(menuItems);
    category.value = "";
}

// takes in a list and a selected div as parameters
// creates a new card for each item
function displayItems(listOfItems) {
    const menuDiv = document.getElementById("menu-div");
    
    // empty content inside element
    menuDiv.innerHTML = "";

    // create a new card for each item
    listOfItems.forEach(item => {
    const itemCard = document.createElement("div");
    itemCard.classList.add("item-card");

    itemCard.innerHTML = `
    <img src="${item.image}">
    <p class="item-descrpt">${item.description}<p>
    <p><strong>${item.price}</strong><p>
    <button class="order-btn">Order</button>
    `;

    menuDiv.appendChild(itemCard);
    })
}