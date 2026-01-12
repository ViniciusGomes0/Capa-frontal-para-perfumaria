const products = [
    { id: 1, name: "212 VIP BLACK", price: 421.00, img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSYo_MSk-7I4Vb0ppCcwJYS2f6eY7NEABsjIPjWdQdOD9dLq2MHtWtfOx3gpiVL9Y4fYFa3q0fPeM6JQ3mXb3UwiABtq6rZ8qZwjdgS2kmRW0mV-asfPl-T0YM" },
    { id: 2, name: "Blue Chanel", price: 740.00, img: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=300" },
    { id: 3, name: "Malbec Flame", price: 239.90, img: "https://a-static.mlcdn.com.br/800x800/malbec-flame-desodorante-colonia-100ml-oboticario/perfumariadiamantedonorte/7891033807611/a3f83ed52a6c43809c40558ee774d57b.jpeg" },
    { id: 4, name: "Assad", price: 174.00, img: "https://m.media-amazon.com/images/I/61vMhElZSJL._AC_UF350,350_QL80_.jpg" },
    { id: 5, name: "VF Golden Colônia", price: 86.90, img: "https://wepink.vtexassets.com/arquivos/ids/160545-1200-auto?v=638822661000770000&width=1200&height=auto&aspect=true" },
    { id: 6, name: "Atheeri", price: 381.00, img: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSRlxiSRJDwbmLh1r1gPZg4GDNXbgscCmtpzxBLDcC031al2aatL6V6okzVvX96EoHisAj_g5B-3KwJ8EV0nOto3W8SNyqfC_khQEhSZy1pzmm4bv4unf9HmQ" },
    { id: 7, name: "Arsenal Gold", price: 279.00, img: "https://m.magazineluiza.com.br/a-static/420x420/arsenal-gold-eau-de-parfum-100ml-gilles-cantuel/sie/6250/7bc0f95cb58bf03f5154bc66e4bde6ba.jpeg" },
    { id: 8, name: "Hugo Boss", price: 430.00, img: "https://www.giraofertas.com.br/wp-content/uploads/2021/06/Boss-Bottled-Night-Hugo-Boss-Eau-de-Toilette-04.jpg" },
    { id: 9, name: "Her Code", price: 244.00, img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQapoM7dOkG8jqwbPdDHmb779-O_gqp-UC3sYbwFW0EvMzKFoBj9ILgGQbVsp1daTdJ5N4BLH57txRcanyOregI7zM7nkADf3sHTjgSZA9TbBnwb1M-MHPUntw" }
];

let cart = [];

const productList = document.getElementById('product-list');

function displayProducts() {
    products.forEach(p => {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${p.img}" alt="${p.name}">
                <h3>${p.name}</h3>
                <span class="price">R$ ${p.price.toFixed(2)}</span>
                <button class="btn-add" onclick="addToCart(${p.id})">Adicionar ao Carrinho</button>
            </div>
        `;
    });
}

function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateCart();
}
function updateCart() {
    document.getElementById('cart-count').innerText = cart.length;
    const cartItems = document.getElementById('cart-items');
    const totalPrice = document.getElementById('total-price');
    
    cartItems.innerHTML = "";
    let total = 0;
    
    cart.forEach((item, index) => {
        total += item.price;
        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name} - <strong>R$ ${item.price.toFixed(2)}</strong></span>
                <button class="btn-remove" onclick="removeFromCart(${index})">Remover</button>
            </div>
        `;
    });
    
    totalPrice.innerText = total.toFixed(2);
}

// NOVA FUNÇÃO:
function removeFromCart(index) {
    cart.splice(index, 1); 
    updateCart(); 
}

const modal = document.getElementById("cart-modal");
const btn = document.getElementById("cart-icon");
const span = document.getElementsByClassName("close")[0];

btn.onclick = () => modal.style.display = "block";
span.onclick = () => modal.style.display = "none";
window.onclick = (event) => {
    if (event.target == modal) modal.style.display = "none";
}

displayProducts();