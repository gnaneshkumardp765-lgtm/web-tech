function displayCartItems(){
    let cartItems = document.getElementById('cart-items');
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let total = 0;

    if(cart.length === 0){
        cartItems.innerHTML = `<h3 style="text-align:center;">🛒 Cart is Empty</h3>`;
        document.getElementById('total-price').innerText = "";
        return;
    }

    cartItems.innerHTML = cart.map((item,index)=>{
        total += Number(item.price);

        return `
        <div class="cart-item">
            <img src="${item.img}">
            <h4>${item.name}</h4>
            <p>₹${item.price}</p>
            <button onclick="removeItem(${index})">Remove</button>
        </div>
        `;
    }).join("");

    document.getElementById('total-price').innerText = "Total: ₹" + total;
}

function removeItem(index){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index,1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCartItems();
}

function clearCart(){
    if(confirm("Are you sure to clear cart?")){
        localStorage.setItem("cart", JSON.stringify([]));
        displayCartItems();
    }
}

function checkout(){
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    if(cart.length === 0){
        alert("Cart is empty!");
    } else {
        alert("Order placed successfully 🎉");
        localStorage.setItem("cart", JSON.stringify([]));
        displayCartItems();
    }
}

// LOAD PROFILE IMAGE IN CART PAGE
let profilePic = document.getElementById("profilePic");

let savedImage = localStorage.getItem("profilePic");

if(savedImage){
    profilePic.src = savedImage;
}

displayCartItems();