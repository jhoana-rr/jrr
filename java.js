let cartCount = 0;
const cartItems = [];

const cartButton = document.getElementById('cartBtn');
const cantidadSpan = document.getElementById('cantidad');
const modal = document.getElementById('cartModal');
const closeModal = document.getElementById('closeModal');
const cartItemsList = document.getElementById('cartItems');
const comprarBtn = document.getElementById('comprar');

// Función para actualizar el carrito
function actualizarCarrito() {
    cantidadSpan.textContent = cartCount;
    // Limpiar la lista
    cartItemsList.innerHTML = '';
    // Agregar los items
    cartItems.forEach((item, index) => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - $${item.price}`;
        // Opcional: botón de eliminar
        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.onclick = () => {
            cartItems.splice(index, 1);
            cartCount--;
            actualizarCarrito();
        };
        li.appendChild(btnEliminar);
        cartItemsList.appendChild(li);
    });
}

// Mostrar modal
document.getElementById('cartBtn').onclick = () => {
    modal.style.display = 'block';
};

// Cerrar modal
closeModal.onclick = () => {
    modal.style.display = 'none';
};
window.onclick = (event) => {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
};

// Agregar viajes al carrito
document.querySelectorAll('.addToCart').forEach(btn => {
    btn.onclick = () => {
        const destino = btn.parentElement;
        const name = destino.getAttribute('data-name');
        const price = destino.getAttribute('data-price');
        cartItems.push({name: name, price: price});
        cartCount++;
        alert(`${name} añadido al carrito`);
        actualizarCarrito();
    };
});

// Comprar
document.getElementById('comprar').onclick = () => {
    if (cartItems.length === 0) {
        alert("El carrito está vacío.");
        return;
    }
    alert("Gracias por su compra!");
    cartItems.length = 0;
    cartCount = 0;
    actualizarCarrito();
    modal.style.display = 'none';
};
