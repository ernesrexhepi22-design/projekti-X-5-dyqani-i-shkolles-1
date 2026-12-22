
const products = [
    {id:1,name:"Fletore e vogël",price:0.50,emoji:"📓"},
    {id:2,name:"Fletore e madhe",price:1,emoji:"📒"},
    {id:3,name:"Fletore me vija",price:1.20,emoji:"📔"},
    {id:4,name:"Fletore me katrorë",price:1.20,emoji:"📓"},
    {id:5,name:"Bllok vizatimi",price:2,emoji:"🎨"},
    {id:6,name:"Libër",price:5,emoji:"📚"},
    {id:7,name:"Fjalor",price:4.50,emoji:"📖"},
    {id:8,name:"Stilolaps blu",price:0.50,emoji:"🖊️"},
    {id:9,name:"Stilolaps i zi",price:0.50,emoji:"🖊️"},
    {id:10,name:"Stilolaps i kuq",price:0.50,emoji:"🖊️"},
    {id:11,name:"Laps HB",price:0.30,emoji:"✏️"},
    {id:12,name:"Laps me ngjyra",price:2.50,emoji:"🖍️"},
    {id:13,name:"Marker",price:1.20,emoji:"🖍️"},
    {id:14,name:"Highlighter",price:1,emoji:"🖍️"},
    {id:15,name:"Korrektor",price:1,emoji:"🖊️"},
    {id:16,name:"Gomë",price:0.40,emoji:"🧽"},
    {id:17,name:"Mprehëse",price:0.70,emoji:"✏️"},
    {id:18,name:"Vizore 20cm",price:0.80,emoji:"📏"},
    {id:19,name:"Vizore 30cm",price:1.20,emoji:"📏"},
    {id:20,name:"Kompas",price:2,emoji:"📐"},
    {id:21,name:"Kalkulator",price:5,emoji:"🧮"},
    {id:22,name:"Gërshërë",price:1.50,emoji:"✂️"},
    {id:23,name:"Ngjitës",price:1,emoji:"🧴"},
    {id:24,name:"Dosje",price:1.50,emoji:"📁"},
    {id:25,name:"Kapëse letrash",price:1,emoji:"📎"},
    {id:26,name:"Çantë shkollore",price:15,emoji:"🎒"},
    {id:27,name:"Kuti lapsash",price:3.50,emoji:"🖊️"},
    {id:28,name:"Shishe uji",price:4,emoji:"🥤"},
    {id:29,name:"Orë dore",price:8,emoji:"⌚"},
    {id:30,name:"USB 32GB",price:7,emoji:"💾"},
    {id:31,name:"Letër A4",price:4,emoji:"📄"},
    {id:32,name:"Ngjyra uji",price:3,emoji:"🎨"},
    {id:33,name:"Brushë pikture",price:1.50,emoji:"🖌️"},
    {id:34,name:"Plastelinë",price:2,emoji:"🟣"},
    {id:35,name:"Set gjeometrik",price:3,emoji:"📐"},
    {id:36,name:"Bllok shënimesh",price:1.50,emoji:"📝"},
    {id:37,name:"Post-it",price:1.20,emoji:"📒"},
    {id:38,name:"Stapler",price:2.50,emoji:"📎"},
    {id:39,name:"Shirit ngjitës",price:0.80,emoji:"📦"},
    {id:40,name:"Mbështjellës librash",price:0.50,emoji:"📕"}
];

let cart = [];

function displayProducts() {
    const list = document.getElementById("product-list");
    list.innerHTML = "";

    products.forEach(product => {
        list.innerHTML += `
            <div class="product">
                <div class="emoji">${product.emoji}</div>
                <h3>${product.name}</h3>
                <p>Produkt shkollor</p>
                <div class="price">${product.price.toFixed(2)} €</div>
                <button onclick="addToCart(${product.id})">
                    Shto në shportë
                </button>
            </div>
        `;
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(p => p.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity:1});
    }

    displayCart();
}

function removeFromCart(id) {
    cart = cart.filter(p => p.id !== id);
    displayCart();
}

function displayCart() {
    const container = document.getElementById("cart-items");
    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = "<p>Shporta është e zbrazët.</p>";
    } else {
        container.innerHTML = "";

        cart.forEach(item => {
            total += item.price * item.quantity;

            container.innerHTML += `
                <div class="cart-item">
                    <span>${item.emoji} ${item.name} x ${item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)} €</span>
                    <button class="remove-btn"
                    onclick="removeFromCart(${item.id})">
                    Largo
                    </button>
                </div>
            `;
        });
    }

    document.getElementById("total").textContent = total.toFixed(2);
}

document.getElementById("order-form").addEventListener("submit", function(e) {
    e.preventDefault();

    if (cart.length === 0) {
        alert("Shto produkte në shportë!");
        return;
    }

    const name = document.getElementById("name").value;

    document.getElementById("message").textContent =
        "Faleminderit " + name + "! Porosia u regjistrua.";

    cart = [];
    displayCart();
    this.reset();
});

displayProducts();
displayCart();

