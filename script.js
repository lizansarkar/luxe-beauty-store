window.addEventListener('scroll', () => {

  const navbar = document.querySelector('.navbar');

  if(window.scrollY > 50){

    navbar.style.background =
    'rgba(0,0,0,0.85)';

  } else {

    navbar.style.background =
    'rgba(0,0,0,0.45)';

  }

});



/* AI PRODUCT RECOMMENDATION */

function recommendProduct(){

  const skinType =
  document.getElementById("skinType").value;

  const result =
  document.getElementById("result");

  if(skinType === "dry"){

    result.innerHTML =
    "✨ Recommended: Hydrating Glow Serum";

  }

  else if(skinType === "oily"){

    result.innerHTML =
    "✨ Recommended: Oil-Free Matte Foundation";

  }

  else if(skinType === "combination"){

    result.innerHTML =
    "✨ Recommended: Balance Skin Cream";

  }

  else{

    result.innerHTML =
    "⚠ Please select skin type";

  }

}



/* MOBILE MENU */

const menuBtn =
document.getElementById("menuBtn");

const navLinks =
document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{

  navLinks.classList.toggle("show-menu");

});



/* REVIEWS SLIDER */

let currentReview = 0;

const reviews =
document.querySelectorAll(".review-card");

setInterval(()=>{

  reviews[currentReview]
  .classList.remove("active");

  currentReview =
  (currentReview + 1) % reviews.length;

  reviews[currentReview]
  .classList.add("active");

},3000);




/* SHOPPING CART */

let total = 0;

function addToCart(product,price){

  const cartItems =
  document.getElementById("cart-items");

  const item =
  document.createElement("p");

  item.innerHTML = `
    <span>${product}</span>
    <span>₹${price}</span>
  `;

  cartItems.appendChild(item);

  total += price;

  document.getElementById("subtotal")
  .innerHTML =
  `₹${total}`;

  document.getElementById("total")
  .innerHTML =
  `₹${total + 199}`;

}