// Función para abrir/cerrar tarjetas
function toggleCard(header) {
    const card = header.closest('.card');
    card.classList.toggle('abierto');
}

// Menú hamburguesa
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger) {
        hamburger.addEventListener('click', function () {
            navMenu.classList.toggle('active');
        });
    }

    // Cerrar menú al hacer clic en enlaces
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
            }
        });
    });

    // Abrir la primera tarjeta por defecto
    const primeraCard = document.querySelector('.card');
    if (primeraCard) {
        primeraCard.classList.add('abierto');
    }
});