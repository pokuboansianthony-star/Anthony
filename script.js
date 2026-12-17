
// ==========================================
// RED & BLUE KITCHEN
// COMPLETE JAVASCRIPT
// ==========================================


// ==========================================
// 1. ACCOUNT SYSTEM
// ==========================================

const signupForm = document.getElementById("signup-form");
const loginForm = document.getElementById("login-form");

const loginScreen = document.getElementById("login-screen");
const mainWebsite = document.getElementById("main-website");

const authMessage = document.getElementById("auth-message");

const showLogin = document.getElementById("show-login");
const showSignup = document.getElementById("show-signup");

const ACCOUNT_KEY = "redBlueKitchenAccount";
const SESSION_KEY = "redBlueKitchenLoggedIn";


// Switch to login form

showLogin.addEventListener("click", function(event) {
    event.preventDefault();

    signupForm.classList.add("hidden");
    loginForm.classList.remove("hidden");

    authMessage.textContent = "";
});


// Switch to signup form

showSignup.addEventListener("click", function(event) {
    event.preventDefault();

    loginForm.classList.add("hidden");
    signupForm.classList.remove("hidden");

    authMessage.textContent = "";
});


// CREATE ACCOUNT

signupForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const existingAccount = localStorage.getItem(ACCOUNT_KEY);

    if (existingAccount) {
        authMessage.textContent =
            "An account already exists. Please log in.";
        return;
    }

    const account = {
        name: document.getElementById("signup-name").value.trim(),

        email: document.getElementById("signup-email")
            .value.trim().toLowerCase(),

        password: document.getElementById("signup-password").value
    };

    if (!account.name || !account.email || !account.password) {
        authMessage.textContent = "Please complete all fields.";
        return;
    }

    localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));

    authMessage.textContent =
        "Account created successfully! You can now log in.";

    signupForm.reset();

    signupForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
});


// LOGIN

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const savedAccount = JSON.parse(
        localStorage.getItem(ACCOUNT_KEY) || "null"
    );

    if (!savedAccount) {
        authMessage.textContent =
            "No account exists. Please create one first.";
        return;
    }

    const email = document.getElementById("customer-email")
        .value.trim().toLowerCase();

    const password = document.getElementById("customer-password").value;

    if (
        email === savedAccount.email &&
        password === savedAccount.password
    ) {
        localStorage.setItem(SESSION_KEY, "true");

        openWebsite(savedAccount.name);
        loginForm.reset();

    } else {
        authMessage.textContent =
            "Incorrect email or password. Please try again.";
    }
});


// OPEN WEBSITE

function openWebsite(name) {

    loginScreen.classList.add("hidden");
    mainWebsite.classList.remove("hidden");

    document.getElementById("welcome-message").textContent =
        "Welcome, " + name + "!";

    updateCart();
}


// LOGOUT

document.getElementById("logout-btn").addEventListener("click", function() {

    localStorage.removeItem(SESSION_KEY);

    mainWebsite.classList.add("hidden");
    loginScreen.classList.remove("hidden");

    loginForm.reset();

    authMessage.textContent = "";
});


// CHECK LOGIN STATUS WHEN PAGE LOADS

window.addEventListener("DOMContentLoaded", function() {

    const isLoggedIn = localStorage.getItem(SESSION_KEY);

    const savedAccount = JSON.parse(
        localStorage.getItem(ACCOUNT_KEY) || "null"
    );

    if (isLoggedIn === "true" && savedAccount) {

        openWebsite(savedAccount.name);

    } else {

        loginScreen.classList.remove("hidden");
        mainWebsite.classList.add("hidden");
    }
});


// ==========================================
// 2. FOOD MENU
// ==========================================

const foods = [

    {
        id: 1,
        name: "Jollof Rice",
        category: "meals",
        price: 12,
        emoji: "🍛",
        description: "Delicious Ghanaian jollof rice."
    },

    {
        id: 2,
        name: "Fried Rice",
        category: "meals",
        price: 14,
        emoji: "🍚",
        description: "Special fried rice with vegetables."
    },

    {
        id: 3,
        name: "Grilled Chicken",
        category: "meals",
        price: 15,
        emoji: "🍗",
        description: "Juicy grilled chicken."
    },

    {
        id: 4,
        name: "Beef Burger",
        category: "meals",
        price: 10,
        emoji: "🍔",
        description: "Fresh burger with beef and vegetables."
    },

    {
        id: 5,
        name: "French Fries",
        category: "sides",
        price: 5,
        emoji: "🍟",
        description: "Golden crispy French fries."
    },

    {
        id: 6,
        name: "Spring Rolls",
        category: "sides",
        price: 6,
        emoji: "🥟",
        description: "Crispy vegetable spring rolls."
    },

    {
        id: 7,
        name: "Chocolate Cake",
        category: "desserts",
        price: 7,
        emoji: "🍰",
        description: "Rich and delicious chocolate cake."
    },

    {
        id: 8,
        name: "Ice Cream",
        category: "desserts",
        price: 4,
        emoji: "🍨",
        description: "Cold and creamy ice cream."
    },

    {
        id: 9,
        name: "Coca-Cola",
        category: "drinks",
        price: 2,
        emoji: "🥤",
        description: "Refreshing Coca-Cola."
    },

    {
        id: 10,
        name: "Fresh Orange Juice",
        category: "drinks",
        price: 4,
        emoji: "🍊",
        description: "Freshly squeezed orange juice."
    }

];


// ==========================================
// 3. DISPLAY FOOD ITEMS
// ==========================================

const foodContainer = document.getElementById("food-container");

function displayFoods(category = "all") {

    foodContainer.innerHTML = "";

    const filteredFoods = category === "all"
        ? foods
        : foods.filter(food => food.category === category);


    filteredFoods.forEach(function(food) {

        const foodCard = document.createElement("div");

        foodCard.className = "food-card";

        foodCard.innerHTML = `

            <div class="food-image">
                <span>${food.emoji}</span>
            </div>

            <div class="food-info">

                <h3>${food.name}</h3>

                <p>${food.description}</p>

                <div class="food-bottom">

                    <span class="food-price">
                        $${food.price.toFixed(2)}
                    </span>

                    <button class="add-btn"
                        onclick="addToCart(${food.id})">
                        + Add
                    </button>

                </div>

            </div>

        `;

        foodContainer.appendChild(foodCard);

    });

}


// Display all food items when the website loads

displayFoods();


// ==========================================
// 4. FOOD CATEGORY FILTERS
// ==========================================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        displayFoods(selectedCategory);

    });

});


// ==========================================
// 5. SHOPPING CART
// ==========================================

let cart = [];


// ADD FOOD TO CART

function addToCart(foodId) {

    const selectedFood = foods.find(function(food) {
        return food.id === foodId;
    });

    if (!selectedFood) return;

    const existingItem = cart.find(function(item) {
        return item.id === foodId;
    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...selectedFood,
            quantity: 1
        });

    }

    updateCart();

    showToast(selectedFood.name + " added to cart!");

}


// CHANGE FOOD QUANTITY

function changeQuantity(foodId, amount) {

    const item = cart.find(function(food) {
        return food.id === foodId;
    });

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        cart = cart.filter(function(food) {
            return food.id !== foodId;
        });

    }

    updateCart();

}


// ==========================================
// 6. UPDATE CART DISPLAY
// ==========================================

function updateCart() {

    const cartItems = document.getElementById("cart-items");

    const subtotalElement = document.getElementById("subtotal");

    const serviceFeeElement = document.getElementById("service-fee");

    const totalElement = document.getElementById("total");


    cartItems.innerHTML = "";

    let subtotal = 0;


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty. Add some delicious food!
            </p>
        `;

    }


    cart.forEach(function(item) {

        subtotal += item.price * item.quantity;

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `

            <div class="cart-item-info">

                <h4>${item.emoji} ${item.name}</h4>

                <p>$${(item.price * item.quantity).toFixed(2)}</p>

            </div>

            <div class="cart-controls">

                <button onclick="changeQuantity(${item.id}, -1)">
                    -
                </button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${item.id}, 1)">
                    +
                </button>

            </div>

        `;

        cartItems.appendChild(cartItem);

    });


    const serviceFee = cart.length > 0 ? 1 : 0;

    const total = subtotal + serviceFee;


    subtotalElement.textContent = "$" + subtotal.toFixed(2);

    serviceFeeElement.textContent = "$" + serviceFee.toFixed(2);

    totalElement.textContent = "$" + total.toFixed(2);

}


// ==========================================
// 7. CHECKOUT
// ==========================================

document.getElementById("checkout-btn").addEventListener("click", function() {

    if (cart.length === 0) {

        showToast("Your cart is empty!");

        return;
    }

    const orderTotal = cart.reduce(function(total, item) {

        return total + (item.price * item.quantity);

    }, 0) + 1;


    alert(
        "Thank you for ordering from Red & Blue Kitchen!\n\n" +
        "Your order total is $" + orderTotal.toFixed(2) +
        "\n\nThis is a school demonstration. No actual payment has been made."
    );


    cart = [];

    updateCart();

});


// ==========================================
// 8. TOAST NOTIFICATIONS
// ==========================================

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(function() {

        toast.classList.remove("show");

    }, 2500);

}


// ==========================================
// 9. INITIALIZE CART
// ==========================================

updateCart();
