const menuItems = [
    {
        type: "hot-drinks",
        name: "Hot Brewed Coffee",
        description: "A blend of a custom selection of beans, lightly roasted to bring out woodsy aromas and smooth flavor. Made fresh every morning.",
        price: "$1.79",
        image: "hot_coffee_1.jpeg" 
    },
    {
        type: "hot-drinks",
        name: "Hot Caffe Latte",
        description: "Hot Caffe Latte. Balanced with steamed milk and light layer of foam.",
        price: "$3.49",
        image: "hot_coffee_2.jpeg" 
    },
    {
        type: "hot-drinks",
        name: "Hot Cappuccino",
        description: "Hot Cappuccino. Dark, rich espresso under a smoothed and stretched layer of thick milk foam.",
        price: "$3.49",
        image: "hot_coffee_3.jpeg" 
    },
    {
        type: "hot-drinks",
        name: "Hot Caffe Mocha",
        description: "Hot Caffe Mocha. Espresso combined with bittersweet mocha sauce and steamed milk.",
        price: "$2.79",
        image: "hot_coffee_4.jpeg" 
    },
    {
        type: "cold-drinks",
        name: "Cold Brew",
        description: "Cold Brew, made from our custom blend of beans.",
        price: "$1.79",
        image: "cold_coffee_1.jpeg"
    },
    {
        type: "cold-drinks",
        name: "Vanilla Cold Brew",
        description: "Vanilla Cold Brew. Our special blend of brew coffee accented with sweet vanilla cream.",
        price: "$3.49",
        image: "cold_coffee_2.jpeg"
    },
    {
        type: "cold-drinks",
        name: "SF Vanilla Cold Brew",
        description: "Sugar Free Vanilla Cold Brew. Our special brew coffee accented with sugar free vanilla cream. All the same great taste without the extra calories.",
        price: "$3.49",
        image: "cold_coffee_3.jpeg"
    },
    {
        type: "cold-drinks",
        name: "N-D Salted Caramel Cold Brew",
        description: "Non-Dairy Salted Caramel Cold Brew. Sweet and savory beverage made with smooth cold brew and non-dairy salted caramel cream.",
        price: "$2.99",
        image: "cold_coffee_4.jpeg"
    },
    {
        type: "pastries",
        name: "Croissant",
        description: "Butter croissant with soft, flaky layers and brown crust. Baked fresh daily.",
        price: "$1.99",
        image: "pastries_1.jpeg"
    },
    {
        type: "pastries",
        name: "Blueberry Muffin",
        description: "Blueberry Muffin. Golden-brown muffin with juicy blueberries.",
        price: "$2.49",
        image: "pastries_2.jpeg"
    },
    {
        type: "pastries",
        name: "Pumkin Muffin with Cream Cheese",
        description: "Pumkin Muffin with Cream Cheese. Spiced pumpkin muffin topped with sweet cream-cheese filling.",
        price: "$2.49",
        image: "pastries_3.jpeg"
    },
    {
        type: "pastries",
        name: "Banana Nut Bread",
        description: "Banana Nut Bread. Bananas, walnuts and pecans mixed into a moist, and nutty banana bread.",
        price: "$2.49",
        image: "pastries_4.jpeg"
    },
    {
        type: "sandwiches",
        name: "Grilled Cheese on Sourdough",
        description: "Crispy Grilled Cheese Sandwich on a sourdough bread. A blend of cheddar, parmesan and mozzarella cheese on sourdough bread.",
        price: "$4.99",
        image: "sandwiches_1.jpeg"
    },
    {
        type: "sandwiches",
        name: "Short Rib Grilled Cheese",
        description: "Short Rib Grilled Cheese. Grilled cheese, elevated with braised short rib, carmelized onion, layered with melted cheese.",
        price: "$4.99",
        image: "sandwiches_2.jpeg"
    },
    {
        type: "sandwiches",
        name: "Ham & Swiss",
        description: "Ham & Swiss cheese on a toasted baguette. Our baguette bread is baked fresh daily.",
        price: "$4.99",
        image: "sandwiches_3.jpeg"
    },
    {
        type: "sandwiches",
        name: "Tomato & Mozzarella on Focaccia",
        description: "Tomato & Mozzarella on Focaccia. Roasted tomatoes, mozzarella, spinach and basil pesto layered on toasted focaccia bread",
        price: "$4.99",
        image: "sandwiches_4.jpeg"
    },
];


// ============== Menu Page =================


// menu filter
const category = document.getElementById("menu-filter");

if (category) {
    
    category.addEventListener('change', listMenuItems);
}

// filter button
const filterBtn = document.getElementById("filter-btn");

if (filterBtn) {

    filterBtn.addEventListener('click', clearFilter);
}

const menuPage = document.getElementById("menu-main");

// run code if on the menu page
if (menuPage) {

    document.addEventListener('DOMContentLoaded', listMenuItems);
}

// determines which items to display on menu page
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

// takes in a list as parameter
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
        <p class="itemCardName"><strong>${item.name}</strong></p>
        <p class="item-descrpt">${item.description}<p>
        <p><strong>${item.price}</strong><p>
        <button class="order-btn">Order</button>
        `;

        const orderBtn = itemCard.querySelector(".order-btn");
        
        // collect item details when order button is clicked
        orderBtn.addEventListener("click", () => {
            const orderEvent = new CustomEvent("confirm-order", {
                detail: {
                    name: item.name,
                    description: item.description,
                    price: item.price
                },
                bubbles: true,
                cancelable: true
            });

            document.addEventListener("confirm-order", function(event) {

                // get order info from event detail
                const orderInfo = event.detail;
                
                // get dialog element
                const orderDialog = document.getElementById("order-dialog");

                // format order information in the dialog
                document.getElementById("item-name").textContent = orderInfo.name;

                document.getElementById("item-description").textContent = orderInfo.description;

                document.getElementById("item-price").textContent = orderInfo.price;

                // dialog buttons
                const confirmBtn = document.getElementById("confirm-btn");
                const cancelBtn = document.getElementById("cancel-btn");

                // open the dialog
                orderDialog.showModal();

                // confirm order
                confirmBtn.onclick = function () {
                    orderDialog.close();
                    console.log("Order Confirmed: ", orderInfo);
                };

                // cancel order
                cancelBtn.onclick = function () {
                    orderDialog.close();
                };

            });

            document.dispatchEvent(orderEvent);
        });

        menuDiv.appendChild(itemCard);
    });
};


// ============== Contact Page =================

const contactPage = document.getElementById("contact-main");

// run code if on the contact page
if (contactPage) {
    
    let sendButton = document.getElementById("send-btn");
    sendButton.addEventListener('click', runForm);

    
    function runForm(event) {

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        // collect all errors if any
        let errorList = validateInput(name, email, message);

        // display each error on screen
        if (errorList.length > 0) {
            let ul = document.getElementById("errorMessage");
            ul.innerHTML = "";

            for (let i = 0; i < errorList.length; i++) {
                let li = document.createElement("li");
                li.innerHTML = errorList[i];
                ul.appendChild(li);
            }

            event.preventDefault();
        } else {

            // display message-sent banner
            const oldElement = document.getElementById("form-container");

            const newElement = document.createElement("div");
            newElement.className = "message-sent";
            newElement.innerHTML = `
            <h2>Message Sent</h2>
            <img src="coffee-cup-320w.jpg">
            `;
            oldElement.replaceWith(newElement);
        }
    };

    function validateInput(name, email, message) {
        let errorMsgs = [];

        const nameRegex = /^[a-zA-Z ]+$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const messageRegex = /^[a-zA-Z0-9\s.,!?'"()-]{1,500}$/;

        if (!nameRegex.test(name)) {
            errorMsgs.push(" Missing Name");
        }; 
        
        if (!emailRegex.test(email)) {
            errorMsgs.push(" Enter valid e-mail")
        };

        if (!messageRegex.test(message)) {
            errorMsgs.push(" Please enter a message");
        };

        return errorMsgs;
    }

};
