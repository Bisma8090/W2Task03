
const cartCount = document.getElementById("cartCount");
const restaurantData=[
    {
        id:1,
         name: "Royal Cheese Burger with extra Fries",
    description: "1 McChicken™, 1 Big Mac™,  1 Royal Cheeseburger, 3 medium",
    price: 23.10,
    currency: "GBP",
    image: "assets/cap1.png",
    type: "burgers"
    },
  {
    id: 2,
    name: "The Classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10,
    currency: "GBP",
    image: "assets/cap1.png",
    type: "burgers"
  },
  {
    id: 3,
    name: "The classics for 3",
    description: "1 McChicken™, 1 Big Mac™,  1 Royal Cheeseburger, 3 medium sized French Fries , 3 cold drinks",
    price: 8.99,
    currency: "GBP",
    image: "assets/cap2.png",
    type: "burgers"
  },
  {
    id: 4,
    name: "The classics for 3",
    description: "1 McChicken™, 1 Big Mac™,  1 Royal Cheeseburger, 3 medium sized French Fries , 3 cold drinks",
    price: 3.50,
    currency: "GBP",
    image: "assets/cap2.png",
    type: "burgers"
  },
  {
    id: 5,
    name: "The classics for 3",
    description: "1 McChicken™, 1 Big Mac™,  1 Royal Cheeseburger, 3 medium sized French Fries , 3 cold drinks",
    price: 4.99,
    currency: "GBP",
    image: "assets/cap1.png",
    type: "burgers"
  },
  {
    id: 6,
    name: "The classics for 3",
    description: "1 McChicken™, 1 Big Mac™,  1 Royal Cheeseburger, 3 medium sized French Fries , 3 cold drinks",
    price: 2.50,
    currency: "GBP",
    image: "assets/cap1.png",
    type: "burgers"
  }, 
   {id:7,
         name: "Royal Cheese Burger with extra Fries",
    description: "1 McChicken™, 1 Big Mac™,  1 Royal Cheeseburger, 3 medium",
    price: 23.10,
    currency: "GBP",
    image: "assets/capture1.png",
    type: "fries"
    },
  {
    id: 8,
    name: "The Classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10,
    currency: "GBP",
    image: "assets/capture1.png",
    type: "fries"
  },
   {id:9,
         name: "Royal Cheese Burger with extra Fries",
    description: "1 McChicken™, 1 Big Mac™,  1 Royal Cheeseburger, 3 medium",
    price: 23.10,
    currency: "GBP",
    image: "assets/capture2.png",
    type: "fries"
    },
  {
    id: 10,
    name: "The Classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10,
    currency: "GBP",
    image: "assets/capture3.png",
    type: "fries"
  }, {id:11,
         name: "Royal Cheese Burger with extra Fries",
    description: "1 McChicken™, 1 Big Mac™,  1 Royal Cheeseburger, 3 medium",
    price: 23.10,
    currency: "GBP",
    image: "assets/capture1.png",
    type: "fries"
    },
  {
    id: 12,
    name: "The Classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10,
    currency: "GBP",
    image: "assets/capture4.png",
    type: "fries"
  },
  {id:13,
         name: "Royal Cheese Burger with extra Fries",
    description: "1 McChicken™, 1 Big Mac™,  1 Royal Cheeseburger, 3 medium",
    price: 23.10,
    currency: "GBP",
    image: "assets/5d3313219f5826551a807235914d422464a98049.png",
    type: "drinks"
    },
  {
    id: 14,
    name: "The Classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10,
    currency: "GBP",
    image: "assets/1ec8c3f10219cce5842feef72ebd68f3cbd7ac74.png",
    type: "drinks"
  },
   {id:15,
         name: "Royal Cheese Burger with extra Fries",
    description: "1 McChicken™, 1 Big Mac™,  1 Royal Cheeseburger, 3 medium",
    price: 23.10,
    currency: "GBP",
    image: "assets/9dc8fe83fcfbfcf874a83b802fbb13957bc8123f.png",
    type: "drinks"
    },
  {
    id: 16,
    name: "The Classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10,
    currency: "GBP",
    image: "assets/9dc8fe83fcfbfcf874a83b802fbb13957bc8123f.png",
    type: "drinks"
  }, {id:17,
         name: "Royal Cheese Burger with extra Fries",
    description: "1 McChicken™, 1 Big Mac™,  1 Royal Cheeseburger, 3 medium",
    price: 23.10,
    currency: "GBP",
    image: "assets/8cf0a38d88122ab30aedf0f1e9b00ff348634b12.png",
    type: "drinks"
    },
  {
    id: 18,
    name: "The Classics for 3",
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: 23.10,
    currency: "GBP",
    image: "assets/9dc8fe83fcfbfcf874a83b802fbb13957bc8123f.png",
    type: "drinks"
  },
];
const drinkContainer = document.getElementById("drinksContainer")
const burgerContainer = document.getElementById("burgerContainer");
const friesContainer = document.getElementById("friesContainer");

function renderProducts(products, container) {
  container.innerHTML = "";

  products.forEach(product => {
    container.innerHTML += `
<div class="bg-white rounded-2xl shadow-[0_-4px_15px_rgba(156,163,175,0.5)] flex justify-between p-6">        
        <div class="w-2/3">
          <h3 class="font-bold text-lg">${product.name}</h3>
          <p class="text-sm text-gray-500 mt-2">
            ${product.description}
          </p>
          <p class="font-bold mt-4">
            ${product.currency} ${product.price}
          </p>
        </div>

        <div class="relative">
          <img src="${product.image}" 
               class="w-32 h-32 object-cover rounded-xl"/>

          <button 
            onclick="addToCart(${product.id})"
            class="absolute bottom-0 right-0 bg-black text-white w-10 h-10 rounded-full text-xl">
            +
          </button>

        </div>

      </div>
    `;
  });
}

renderProducts(restaurantData.filter(i=>i.type==="burgers"), burgerContainer);
renderProducts(restaurantData.filter(i=>i.type==="fries"), friesContainer);
renderProducts(restaurantData.filter(i=>i.type==="drinks"), drinksContainer);

 function showSlide(slide) {
  const slider = document.getElementById("reviewSlider");

  if (slide === 1) {
    slider.style.transform = "translateX(0%)";
  }

  if (slide === 2) {
    slider.style.transform = "translateX(-100%)";
  }
}
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(id) {

  const product = restaurantData.find(p => p.id === id);

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      ...product,
      qty: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  window.location.href = "cart.html";
}
