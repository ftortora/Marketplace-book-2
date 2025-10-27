window.onload = () => {
  const params = new URLSearchParams(location.search);
  const id = params.get("id");

  if (!id) {
    window.location.href = "index.html";
    return;
  }

  fetchBookDetails(id);
  updateCartBadge();
};

const fetchBookDetails = (asin) => {
  fetch("https://striveschool-api.herokuapp.com/books/" + asin)
    .then((res) => res.json())
    .then((book) => {
      displayBookDetails(book);
    })
    .catch((err) => {
      console.error(err);
      alert("Errore nel caricamento del libro");
    });
};

const displayBookDetails = (book) => {
  document.getElementById("book-image").src = book.img;
  document.getElementById("book-image").alt = book.title;
  document.getElementById("book-title").textContent = book.title;
  document.getElementById("book-price").textContent =
    "€ " + parseFloat(book.price).toFixed(2);
  document.getElementById("book-category").textContent =
    book.category.toUpperCase();
  document.getElementById("book-asin").textContent = book.asin;
  document.getElementById("book-cat").textContent = book.category;
};

const increaseQty = () => {
  const input = document.getElementById("quantity");
  let value = parseInt(input.value) || 1;
  if (value < 10) {
    input.value = value + 1;
  }
};

const decreaseQty = () => {
  const input = document.getElementById("quantity");
  let value = parseInt(input.value) || 1;
  if (value > 1) {
    input.value = value - 1;
  }
};

const addToCartFromDetails = () => {
  const params = new URLSearchParams(location.search);
  const asin = params.get("id");
  const title = document.getElementById("book-title").textContent;
  const price = document
    .getElementById("book-price")
    .textContent.replace("€ ", "");
  const qty = parseInt(document.getElementById("quantity").value) || 1;

  let cart = JSON.parse(localStorage.getItem("bookstore-cart")) || [];

  const existingItem = cart.find((item) => item.asin === asin);
  if (existingItem) {
    existingItem.quantity += qty;
  } else {
    cart.push({
      asin,
      title,
      price: parseFloat(price),
      quantity: qty,
    });
  }

  localStorage.setItem("bookstore-cart", JSON.stringify(cart));
  updateCartBadge();
  alert(`${qty} copia/e aggiunta/e al carrello!`);
};

const updateCartBadge = () => {
  const cart = JSON.parse(localStorage.getItem("bookstore-cart")) || [];
  const countBadge = document.getElementById("cart-count");
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  countBadge.textContent = totalItems;
};
