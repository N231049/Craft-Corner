// Product details are stored in an array.
const products = [
  { name: "Clay Flower Pot", price: 250, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=600&q=80", description: "A small handmade pot for plants." },
  { name: "Jute Bag", price: 350, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80", description: "A reusable bag made with jute." },
  { name: "Handmade Earrings", price: 200, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=600&q=80", description: "Simple earrings for everyday use." },
  { name: "Wall Art", price: 450, image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80", description: "Colourful art for your room." },
  { name: "Decorative Cushion", price: 550, image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80", description: "A cushion cover for home decoration." },
  { name: "Clay Cup", price: 180, image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80", description: "A handmade cup for your tea or coffee." }
];

const productList = document.getElementById("product-list");
let cartCount = 0;

// Display product cards using a loop.
for (let i = 0; i < products.length; i++) {
  const product = products[i];
  const card = document.createElement("article");
  card.className = "product-card";
  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p>${product.description}</p>
    <p><strong>Price: ₹${product.price}</strong></p>
    <button class="add-button" type="button">Add to Cart</button>
  `;
  card.querySelector("button").addEventListener("click", function () {
    cartCount++;
    document.getElementById("cart-count").textContent = cartCount;
    document.getElementById("cart-message").textContent = product.name + " added to cart.";
  });
  productList.appendChild(card);
}

// Show a greeting based on the time.
const hour = new Date().getHours();
let greeting = "Good Evening! Welcome to Craft Corner.";
if (hour < 12) {
  greeting = "Good Morning! Welcome to Craft Corner.";
} else if (hour < 17) {
  greeting = "Good Afternoon! Welcome to Craft Corner.";
}
document.getElementById("greeting").textContent = greeting;

// Display the current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();

// Change between light and dark themes.
document.getElementById("theme-button").addEventListener("click", function () {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    this.textContent = "Light mode";
  } else {
    this.textContent = "Dark mode";
  }
});

// Check the contact form before showing a success message.
document.getElementById("contact-form").addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  document.getElementById("name-error").textContent = name.length < 3 ? "Enter at least 3 characters." : "";
  document.getElementById("email-error").textContent = !emailPattern.test(email) ? "Enter a valid email." : "";
  document.getElementById("message-error").textContent = message.length < 10 ? "Enter at least 10 characters." : "";

  if (name.length >= 3 && emailPattern.test(email) && message.length >= 10) {
    document.getElementById("form-result").textContent = "Thank you! Your form is valid. (Demo only - no message was sent.)";
  } else {
    document.getElementById("form-result").textContent = "Please correct the errors above.";
  }
});

// Ask before opening social media websites.
document.querySelectorAll(".external-link").forEach(function (link) {
  link.addEventListener("click", function (event) {
    if (!confirm("Do you want to open this website?")) {
      event.preventDefault();
    }
  });
});

// Show the Back to Top button after scrolling 300 pixels.
window.addEventListener("scroll", function () {
  const topButton = document.getElementById("back-to-top");
  if (window.scrollY > 300) {
    topButton.classList.add("show");
  } else {
    topButton.classList.remove("show");
  }
});
document.getElementById("back-to-top").addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// A small welcome message when the page opens.
alert("Welcome to Craft Corner!");
