let foods = [
 {name:"Chicken Biryani", price:220, img:"https://i.pinimg.com/736x/6b/eb/00/6beb002949a32755ae241b13f067f5c8.jpg"},
 {name:"Pizza", price:180, img:"https://source.unsplash.com/300x200/?pizza"},
 {name:"Burger", price:120, img:"https://source.unsplash.com/300x200/?burger"},
 {name:"Shawarma", price:140, img:"https://source.unsplash.com/300x200/?shawarma"},
 {name:"Fried Rice", price:150, img:"https://source.unsplash.com/300x200/?friedrice"},
 {name:"Noodles", price:130, img:"https://source.unsplash.com/300x200/?noodles"},
 {name:"Chicken 65", price:170, img:"https://source.unsplash.com/300x200/?friedchicken"},
 {name:"Sandwich", price:90, img:"https://source.unsplash.com/300x200/?sandwich"},
 {name:"French Fries", price:100, img:"https://source.unsplash.com/300x200/?fries"},
 {name:"Ice Cream", price:80, img:"https://source.unsplash.com/300x200/?icecream"},
 {name:"Pasta", price:160, img:"https://source.unsplash.com/300x200/?pasta"},
 {name:"Momos", price:110, img:"https://source.unsplash.com/300x200/?momos"}
];

// let foods=[
//  {name:"Chicken Biryani",price:220,img:"https://i.pinimg.com/736x/6b/eb/00/6beb002949a32755ae241b13f067f5c8.jpg"},
//  {name:"Pizza",price:180,img:"https://i.pinimg.com/736x/93/50/c0/9350c0f6116de6745968b8d92d26ef4e.jpg"},
//  {name:"Burger",price:120,img:"https://i.pinimg.com/736x/ef/d1/ab/efd1ab4b55f460cd93a174e139a0da96.jpg"},
//  {name:"Shawarma",price:140,img:"https://i.pinimg.com/736x/aa/b4/05/aab405978209f8ecb717da319268224f.jpg"},
//  {name:"Fried Rice",price:150,img:"https://i.pinimg.com/736x/68/22/d8/6822d8fe205384788117293f957dd416.jpg"},
//  {name:"Noodles",price:130,img:"https://i.pinimg.com/1200x/c8/8f/87/c88f879c43132a502ef554ad509bbee1.jpg"},
//  {name:"Chicken 65",price:170,img:"https://i.pinimg.com/1200x/9f/9a/78/9f9a78e92439ed195a656326c8dc68a4.jpg"},
//  {name:"Sandwich",price:90,img:"https://i.pinimg.com/736x/d1/42/af/d142aff39a5ed30cd29cfe0e5f621a2c.jpg"},
//  {name:"Fries",price:100,img:"https://i.pinimg.com/736x/51/30/2e/51302ec5fbd95944281940debf39e79b.jpg"},
//  {name:"Ice Cream",price:80,img:"https://i.pinimg.com/736x/cb/87/9f/cb879f5164abe0e96109151666134572.jpg"}
// ];
let cartItems = [];

$(document).ready(function(){

  foods.forEach((food,index)=>{
    $("#foodMenu").append(`
      <div class="food-card">
        <img src="${food.img}">
        <h3>${food.name}</h3>
        <p>₹ ${food.price}</p>
        <button onclick="addToCart(${index})">Add to Cart</button>
      </div>
    `);
  });

});

function addToCart(index){
  cartItems.push(foods[index]);
  alert(foods[index].name + " added to cart 🛒");
}

function cart(){
  alert("Use menu cards to add food 😄");
}

function order(){
  sessionStorage.setItem("cartCount", cartItems.length);
  window.location.href="order.html";
}

function payment(){
  window.location.href="payment.html";
}
$(document).ready(function(){
 foods.forEach((food,i)=>{
  $("#foodMenu").append(`
   <div class="food-card">
     <img src="${food.img}">
     <h3>${food.name}</h3>
     <p>₹ ${food.price}</p>
     <button onclick="addToCart(${i})">Add to Cart</button>
   </div>`);
 });
});

// add to cart
function addToCart(i){
 cartItems.push(foods[i]);
 alert(foods[i].name+" added to cart 🛒");
}

// go to cart page
function order(){
 window.location="cart.html";
}

function updateCartUI(){
  document.getElementById("cartCount").innerText = cartItems.length;
}

function addToCart(name, price){
  cartItems.push({name, price});
  updateCartUI();
  alert(name + " added to cart");
}