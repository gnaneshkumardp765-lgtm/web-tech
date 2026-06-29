let foods = [
{ id:1, name:"Pepperoni Pizza", price:249, category:"Pizza", img:"https://images.unsplash.com/photo-1601924638867-3ec2c4c9e1b9" },
{ id:2, name:"Margherita Pizza", price:179, category:"Pizza", img:"https://images.unsplash.com/photo-1593560708920-61dd98c46a4e" },
{ id:3, name:"Chicken Burger", price:169, category:"Burger", img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd" },
{ id:4, name:"Double Cheese Burger", price:199, category:"Burger", img:"https://images.unsplash.com/photo-1550547660-d9450f859349" },
{ id:5, name:"Hyderabadi Biryani", price:279, category:"Biryani", img:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec" },
{ id:6, name:"Egg Biryani", price:179, category:"Biryani", img:"https://images.unsplash.com/photo-1633945274309-2c16c9682a8b" },
{ id:7, name:"Veg Spring Rolls", price:129, category:"Rolls", img:"https://images.unsplash.com/photo-1604908812855-8bfc7b9e57f5" },
{ id:8, name:"Chicken Kathi Roll", price:159, category:"Rolls", img:"https://images.unsplash.com/photo-1625944231960-3c6d7c2d1c6b" },
{ id:9, name:"Chocolate Brownie", price:99, category:"Desserts", img:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c" },
{ id:10, name:"Vanilla Cupcake", price:79, category:"Desserts", img:"https://images.unsplash.com/photo-1486427944299-d1955d23e34d" },
{ id:11, name:"Oreo Shake", price:149, category:"Drinks", img:"https://images.unsplash.com/photo-1577805947697-89e18249d767" },
{ id:12, name:"Fruit Punch", price:119, category:"Drinks", img:"https://images.unsplash.com/photo-1551024709-8f23befc6f87" },
{ id:13, name:"Chicken Popcorn", price:139, category:"Snacks", img:"https://images.unsplash.com/photo-1625944525533-473f1a3d54a9" },
{ id:14, name:"Garlic Bread", price:99, category:"Snacks", img:"https://images.unsplash.com/photo-1604908176997-125f25cc6f3d" },
{ id:15, name:"Paneer 65", price:159, category:"Snacks", img:"https://images.unsplash.com/photo-1601050690597-df0568f70950" },
{ id:16, name:"BBQ Chicken Pizza", price:289, category:"Pizza", img:"https://images.unsplash.com/photo-1548365328-9f547fb0953c" },
{ id:17, name:"Peri Peri Fries", price:119, category:"Snacks", img:"https://images.unsplash.com/photo-1585238342028-4c1f61a6f6e3" },
{ id:18, name:"Butter Chicken Roll", price:169, category:"Rolls", img:"https://images.unsplash.com/photo-1606755962773-d324e2f3f54c" },
{ id:19, name:"Strawberry Ice Cream", price:99, category:"Desserts", img:"https://images.unsplash.com/photo-1505253210343-8c4cbd1c0cfa" },
{ id:20, name:"Blue Lagoon", price:129, category:"Drinks", img:"https://images.unsplash.com/photo-1544145945-f90425340c7e" }
];

let foodList = document.getElementById("foodList");
let search = document.getElementById("search");
let category = document.getElementById("category");

// DISPLAY
function displayFoods(data){
    foodList.innerHTML = "";
    data.forEach(food=>{
        foodList.innerHTML += `
        <div class="food-item">
            <img src="${food.img}">
            <h4>${food.name}</h4>
            <p>₹${food.price}</p>
            <button onclick="addToCart(${food.id})">Add to Cart</button>
        </div>`;
    });
}

// ADD TO CART
function addToCart(id){
    let item = foods.find(f => f.id === id);

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(item);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(item.name + " added to cart 🛒");
}

// SEARCH
search.addEventListener("input", ()=>{
    let val = search.value.toLowerCase();
    displayFoods(foods.filter(f=>f.name.toLowerCase().includes(val)));
});

// CATEGORY
category.addEventListener("change", ()=>{
    let val = category.value;
    if(val==="All") displayFoods(foods);
    else displayFoods(foods.filter(f=>f.category===val));
});
// LOAD PROFILE IMAGE
let profilePic = document.getElementById("profilePic");

// get image from localStorage
let savedImage = localStorage.getItem("profilePic");

if(savedImage){
    profilePic.src = savedImage;
}

displayFoods(foods);