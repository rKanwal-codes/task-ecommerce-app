let cart = [];

fetch("http://localhost:5000/products")
  .then(res => res.json())
  .then(data => {
    let div = document.getElementById("products");

    data.forEach(p => {
      div.innerHTML += `
        <p>${p.name} - Rs ${p.price}
        <button onclick='addToCart("${p.name}")'>Add</button></p>
      `;
    });
  });

function addToCart(item) {
  cart.push(item);
  document.getElementById("cart").innerHTML = cart.join(", ");
}

function checkout() {
  fetch("http://localhost:5000/checkout", {
    method: "POST"
  })
  .then(res => res.text())
  .then(msg => {
    cart = [];
    document.getElementById("cart").innerHTML = "";
    alert(msg);
  });
}