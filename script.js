let cart = [];

function addToCart(button) {
  const product = button.parentElement;
  const name = product.getAttribute('data-name');
  const price = product.getAttribute('data-price');
  const discount = product.getAttribute('data-discount');
  cart.push({ name, price, discount });
  displayCart();
}

function displayCart() {
  const cartList = document.getElementById('cart-items');
  cartList.innerHTML = '';
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - ₹${item.price} (Disc ${item.discount}%)`;
    cartList.appendChild(li);
  });
}

function placeOrder() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  let message = "Hello! I want to order:\n";
  cart.forEach(item => {
    message += `• ${item.name} - ₹${item.price} (Disc ${item.discount}%)\n`;
  });
  const phoneNumber = "91XXXXXXXXXX"; // এখানে তোমার WhatsApp নম্বর দাও
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}
