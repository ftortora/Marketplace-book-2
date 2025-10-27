const url = "https://striveschool-api.herokuapp.com/books";
let cart = [];
let allBooks = [];

window.onload = () => {
  loadCartFromStorage();
  fetchBooks();
  updateCartBadge();
};

const fetchBooks = () => {
  const grid = document.getElementById("books-grid");
  grid.innerHTML =
    '<div class="spinner-container"><div class="spinner"></div></div>';

  fetch(url)
    .then((raw) => raw.json())
    .then((res) => {
      allBooks = res;
      renderBooks(res);
    })
    .catch((err) => {
      console.error(err);
      grid.innerHTML =
        '<p style="text-align: center; color: red;">Errore nel caricamento dei libri</p>';
    });
};

const renderBooks = (books) => {
  const grid = document.getElementById("books-grid");
  grid.innerHTML = books
    .map(
      (book) => `
            <div class="book-card" id="book_${
              book.asin
            }" onclick="goToDetails('${book.asin}')">
                <img src="${book.img}" alt="${book.title}" class="book-image">
                <div class="book-info">
                    <p class="book-title">${book.title}</p>
                    <div class="book-price">€ ${parseFloat(book.price).toFixed(
                      2
                    )}</div>
                    <div class="book-actions" onclick="event.stopPropagation()">
                        <button class="btn-add" onclick="addToCart('${
                          book.asin
                        }', '${book.title}', ${book.price})">
                            <i class="fas fa-shopping-cart"></i> Aggiungi
                        </button>
                        <button class="btn-hide" onclick="hideCard(event)">
                            <i class="fas fa-eye-slash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `
    )
    .join("");
};

const addToCart = (asin, title, price) => {
  const item = cart.find((item) => item.asin === asin);

  if (item) {
    item.quantity += 1;
  } else {
    cart.push({
      asin,
      title,
      price: parseFloat(price),
      quantity: 1,
    });
  }

  saveCartToStorage();
  updateCart();
  const card = document.getElementById("book_" + asin);
  card.style.borderColor = "#ff9900";
  card.style.borderWidth = "2px";
};

const removeFromCart = (asin) => {
  cart = cart.filter((item) => item.asin !== asin);
  saveCartToStorage();
  updateCart();
  const card = document.getElementById("book_" + asin);
  card.style.border = "1px solid #ddd";
};

const updateCart = () => {
  const cartItems = document.getElementById("cart-items");
  const countBadge = document.getElementById("cart-count");

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Il carrello è vuoto</p>';
    countBadge.textContent = "0";
    document.getElementById("subtotal").textContent = "€ 0.00";
    document.getElementById("total").textContent = "€ 0.00";
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">€ ${item.price.toFixed(2)} x ${
        item.quantity
      }</div>
                </div>
                <button class="btn-remove" onclick="removeFromCart('${
                  item.asin
                }')">Rimuovi</button>
            </div>
        `
    )
    .join("");

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  countBadge.textContent = totalItems;

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  document.getElementById("subtotal").textContent = "€ " + subtotal.toFixed(2);
  document.getElementById("total").textContent = "€ " + subtotal.toFixed(2);
};

const updateCartBadge = () => {
  const countBadge = document.getElementById("cart-count");
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  countBadge.textContent = totalItems;
};

const emptyCart = () => {
  cart = [];
  saveCartToStorage();
  document.querySelectorAll(".book-card").forEach((card) => {
    card.style.border = "1px solid #ddd";
  });
  updateCart();
};

const hideCard = (event) => {
  event.target.closest(".book-card").style.display = "none";
};

const searchBook = (event) => {
  const query = event.target.value.toLowerCase();
  const cards = document.querySelectorAll(".book-card");

  cards.forEach((card) => {
    const title = card.querySelector(".book-title").textContent.toLowerCase();
    card.style.display = title.includes(query) ? "block" : "none";
  });
};

const toggleCart = () => {
  const panel = document.getElementById("cart-panel");
  panel.classList.toggle("active");
};

const goToDetails = (asin) => {
  window.location.href = "details.html?id=" + asin;
};

const saveCartToStorage = () => {
  localStorage.setItem("bookstore-cart", JSON.stringify(cart));
};

const loadCartFromStorage = () => {
  const saved = localStorage.getItem("bookstore-cart");
  if (saved) {
    cart = JSON.parse(saved);
    updateCart();
  }
};
