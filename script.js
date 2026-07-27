// =======================
// CART SYSTEM
// =======================


let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart = cart.map(item => {

    return {

        name: item.name || "",

        price: Number(item.price) || 0,

        image: item.image || "",

        quantity: Number(item.quantity) || 1

    };

});


localStorage.setItem(
    "cart",
    JSON.stringify(cart)
);


// ADD TO CART

document.querySelectorAll(".cart-btn").forEach(button => {

    button.addEventListener("click", () => {

        let card = button.closest(".card");

        let product = {

            name: card.querySelector("h3").innerText,

            price: Number(
                card.querySelector("h4")
                .innerText
                .replace("$","")
            ),

            image: card.querySelector("img").src,

            quantity: 1

        };


        let existing = cart.find(
            item => item.name === product.name
        );


        if(existing){

            existing.quantity++;

        }

        else{

            cart.push(product);

        }


        saveCart();

        updateCart();


        alert(product.name + " added to cart");


    });


});





// SAVE CART

function saveCart(){

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}





// DISPLAY CART

function updateCart(){


let cartItems = document.getElementById("cart-items");

let totalItems = document.getElementById("total-items");

let totalPrice = document.getElementById("total-price");

let cartCount = document.getElementById("cart-count");


if(!cartItems) return;



cartItems.innerHTML="";


let items = 0;

let price = 0;



if(cart.length === 0){

    cartItems.innerHTML =
    "<p>Your cart is empty.</p>";

}



cart.forEach((item,index)=>{


items += item.quantity;

price += item.price * item.quantity;



cartItems.innerHTML += `


<div class="cart-item">


<img src="${item.image}">


<div>


<h3>${item.name}</h3>


<p>$${item.price}</p>



<div class="quantity-controls">


<button onclick="changeQuantity(${index},-1)">
-
</button>


<span>
${item.quantity}
</span>


<button onclick="changeQuantity(${index},1)">
+
</button>


</div>



<button onclick="removeItem(${index})">

Remove

</button>



</div>


</div>


`;



});




if(totalItems)
totalItems.innerHTML = items;


if(totalPrice)
totalPrice.innerHTML = price;


if(cartCount)
cartCount.innerHTML = items;



}






// CHANGE QUANTITY


function changeQuantity(index,value){


cart[index].quantity += value;



if(cart[index].quantity <= 0){

    cart.splice(index,1);

}



saveCart();

updateCart();


}






// REMOVE ITEM


function removeItem(index){


cart.splice(index,1);


saveCart();

updateCart();


}






// CLEAR CART


let clearCart =
document.getElementById("clear-cart");


if(clearCart){


clearCart.addEventListener("click",()=>{


cart=[];


saveCart();

updateCart();


});


}








// PRODUCT SEARCH


let searchInput =
document.getElementById("searchInput");



if(searchInput){


searchInput.addEventListener("keyup",()=>{


let value =
searchInput.value.toLowerCase();



document.querySelectorAll(".card")
.forEach(card=>{


let name =
card.querySelector("h3")
.innerText
.toLowerCase();



if(name.includes(value)){


card.style.display="block";


}

else{


card.style.display="none";


}



});


});


}









// DARK MODE


let darkToggle =
document.getElementById("dark-toggle");


if(darkToggle){


darkToggle.addEventListener("click",()=>{


document.body.classList.toggle("dark");


});


}








// FAQ


document.querySelectorAll(".faq-item")
.forEach(item=>{


item.addEventListener("click",()=>{


item.classList.toggle("active");


});


});








// APPOINTMENT FORM


let appointmentForm =
document.querySelector(".appointment-form");


if(appointmentForm){


appointmentForm.addEventListener("submit",(e)=>{


e.preventDefault();


alert(
"Your appointment request has been submitted. Our team will contact you soon!"
);


appointmentForm.reset();


});


}








// CHECKOUT


let checkoutBtn =
document.getElementById("checkout-btn");


if(checkoutBtn){


checkoutBtn.addEventListener("click",()=>{


document
.getElementById("checkout")
.scrollIntoView({

behavior:"smooth"

});


});


}




let checkoutForm =
document.getElementById("checkout-form");


if(checkoutForm){


checkoutForm.addEventListener("submit",(e)=>{


e.preventDefault();


alert(
"Thank you! Your order has been placed successfully."
);



cart=[];


saveCart();

updateCart();


checkoutForm.reset();


});


}








// BMI CALCULATOR


let bmiButton =
document.getElementById("calculate-bmi");



if(bmiButton){


bmiButton.addEventListener("click",()=>{


let weight =
document.getElementById("weight").value;


let height =
document.getElementById("height").value;



if(weight==="" || height===""){


alert("Please enter weight and height");

return;


}



height = height / 100;



let bmi =
(weight/(height*height))
.toFixed(2);



let category;



if(bmi < 18.5){

category="Underweight";

}

else if(bmi < 25){

category="Normal Weight";

}

else if(bmi < 30){

category="Overweight";

}

else{

category="Obese";

}




document.getElementById("bmi-result")
.innerHTML =

`Your BMI is <b>${bmi}</b> (${category})`;



});


}









// REVIEW SLIDER


let slides =
document.querySelectorAll(".review-slide");


let currentSlide = 0;


function showSlide(index){


slides.forEach(slide=>{

slide.classList.remove("active");

});


slides[index].classList.add("active");


}



let next =
document.querySelector(".next");


let prev =
document.querySelector(".prev");



if(slides.length > 0){



next.addEventListener("click",()=>{


currentSlide++;


if(currentSlide >= slides.length)
currentSlide=0;


showSlide(currentSlide);


});





prev.addEventListener("click",()=>{


currentSlide--;


if(currentSlide < 0)
currentSlide=slides.length-1;


showSlide(currentSlide);


});





setInterval(()=>{


currentSlide++;


if(currentSlide >= slides.length)
currentSlide=0;


showSlide(currentSlide);



},5000);



}








// LOAD CART WHEN PAGE OPENS


updateCart();
