// scrip.js - maneja header (menu) y carrito como array (persistente entre páginas)

const productos = {
    "lip-gloss": { nombre: "Lip Gloss", precio: 9000 },
    "base": { nombre: "Base de Maquillaje", precio: 20300 },
    "corrector": { nombre: "Corrector de Ojos", precio: 15000 },
    "arqueador": { nombre: "Arqueador de Ojos", precio: 9000 },
    "delineador-liquido": { nombre: "Delineador Líquido", precio: 7200 },
    "delineador-marron": { nombre: "Delineador Marrón", precio: 7200 },
    "delineador-labios": { nombre: "Delineador de Labios", precio: 6800 },
    "sombras": { nombre: "Sombras de Ojos", precio: 18300 },
    "oleo": { nombre: "Óleo Capilar", precio: 30000 },
    "crema-skala-rizos": { nombre: "Crema Skala para rizos", precio: 7000 },
    "mascarilla-rizadas": { nombre: "Mascarilla Skala para rizadas", precio: 8000 },
    "cepillo-para-rizadas": { nombre: "Cepillo para rizadas", precio: 5000 },
    "skala-lacio": { nombre: "Crema Skala para lacias", precio: 7000 },
    "skala-expert": { nombre: "Crema Skala expert", precio: 7000 },
    "cepillo-para-lacias": { nombre: "Cepillo para lacias", precio: 5000 }
};

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav-links');
    const carritoBtn = document.getElementById('carrito-btn');
    const carritoDiv = document.getElementById('carrito');
    const listaCarrito = document.getElementById('listaCarrito');
    const vaciarBtn = document.getElementById('vaciarCarrito');
    const totalProductosEl = document.getElementById('totalProductos');

    // carrito como array
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

    // --- Funciones carrito ---
    window.cambiarCantidad = function(id, valor) {
        const item = carrito.find(p => p.id === id);
        if (!item) return;
        item.cantidad += valor;
        if (item.cantidad < 1) item.cantidad = 1;
        actualizarCarrito();
    };

    window.agregarAlCarritoConCantidad = function(id) {
        const qtySpan = document.getElementById(`qty-${id}`);
        const cantidad = parseInt(qtySpan?.textContent, 10) || 1;
        if (!productos[id]) return;

        const itemExistente = carrito.find(p => p.id === id);
        if (itemExistente) {
            itemExistente.cantidad += cantidad;
        } else {
            carrito.push({ id, ...productos[id], cantidad });
        }

        if (qtySpan) qtySpan.textContent = 1;
        actualizarCarrito();

        if (carritoDiv) {
            carritoDiv.classList.add('active');
            carritoDiv.setAttribute('aria-hidden', 'false');
        }
    };

    function eliminarDelCarrito(id) {
        carrito = carrito.filter(item => item.id !== id);
        actualizarCarrito();
    }

    function vaciarCarrito() {
        carrito = [];
        actualizarCarrito();
    }

    window.vaciarCarrito = vaciarCarrito;

    function actualizarCarrito() {
        if (!listaCarrito) return;
        listaCarrito.innerHTML = '';
        let cantidadTotal = 0;
        let totalDinero = 0;

        carrito.forEach(item => {
            cantidadTotal += item.cantidad;
            totalDinero += item.precio * item.cantidad;

            const li = document.createElement('li');
            li.textContent = `${item.nombre} x${item.cantidad} - $${item.precio * item.cantidad}`;

            const btnEliminar = document.createElement('button');
            btnEliminar.textContent = "✖";
            btnEliminar.setAttribute('aria-label', `Eliminar ${item.nombre}`);
            btnEliminar.style.marginLeft = "8px";
            btnEliminar.style.fontWeight = "normal";
            btnEliminar.style.fontSize = "18px";
            btnEliminar.style.background = "transparent";
            btnEliminar.style.color = "#d12";
            btnEliminar.style.border = "none";
            btnEliminar.style.cursor = "pointer";
            btnEliminar.onclick = () => eliminarDelCarrito(item.id);

            li.appendChild(btnEliminar);
            listaCarrito.appendChild(li);
        });

        if (totalProductosEl) {
            totalProductosEl.textContent = `Total productos: ${cantidadTotal} | Total $: ${totalDinero}`;
        }

        localStorage.setItem('carrito', JSON.stringify(carrito));
    }

    actualizarCarrito();

    // --- Header/Menu ---
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            nav.classList.toggle('active');
        });
    }

    if (carritoBtn && carritoDiv) {
        carritoBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isActive = carritoDiv.classList.toggle('active');
            carritoDiv.setAttribute('aria-hidden', isActive ? 'false' : 'true');
        });
    }

    if (vaciarBtn) {
        vaciarBtn.addEventListener('click', (e) => {
            e.preventDefault();
            vaciarCarrito();
        });
    }

    const outsideHandler = (e) => {
        if (carritoDiv && carritoBtn) {
            if (!e.target.closest('#carrito') && !e.target.closest('#carrito-btn')) {
                carritoDiv.classList.remove('active');
                carritoDiv.setAttribute('aria-hidden', 'true');
            }
        }
        if (nav && menuToggle) {
            if (!e.target.closest('.nav-links') && !e.target.closest('.menu-toggle')) {
                nav.classList.remove('active');
            }
        }
    };

    document.addEventListener('click', outsideHandler);
    document.addEventListener('touchstart', outsideHandler, { passive: true });

    window.addEventListener('scroll', () => {
        if (carritoDiv) {
            carritoDiv.classList.remove('active');
            carritoDiv.setAttribute('aria-hidden', 'true');
        }
        if (nav) nav.classList.remove('active');
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') {
            if (carritoDiv) carritoDiv.classList.remove('active');
            if (nav) nav.classList.remove('active');
        }
    });

    // --- 💌 EMAILJS ---
    if (typeof emailjs !== "undefined") {
        emailjs.init("JAQPYTAKp4MJ4Sn8J");

        const form = document.getElementById("formContacto");
        if (form) {
            form.addEventListener("submit", function (event) {
                event.preventDefault();
                emailjs
                    .sendForm("service_1vfl0of", "template_atr1xae", this)
                    .then(function () {
                        alert("💌 ¡Mensaje enviado correctamente! Gracias por contactarnos.");
                        form.reset();
                    })
                    .catch(function (error) {
                        alert("❌ Ocurrió un error al enviar el mensaje. Revisá la consola para más detalles.");
                        console.log("Error:", error);
                    });
            });
        }
    } else {
        console.error("❌ EmailJS no se cargó correctamente.");
    }
});
