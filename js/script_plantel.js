// Alternar visibilidad de las tarjetas del plantel
function toggleInfo(infoId) {
const infoElement = document.getElementById(infoId);
if (infoElement.style.display === "none" || infoElement.style.display === "") {
    infoElement.style.display = "block";
} else {
    infoElement.style.display = "none";
}
}

// Inicializar los elementos de información como ocultos
document.addEventListener('DOMContentLoaded', () => {
const infoElements = document.querySelectorAll('.info');
infoElements.forEach(element => {
    element.style.display = "none";
});

  // Función para el menú hamburguesa
const hamburguer = document.querySelector('.menu__hamburguer');
const menuLinks = document.querySelector('.menu__links');


if (hamburguer && menuLinks) {
    hamburguer.addEventListener('click', () => {
    const isOpen = menuLinks.classList.toggle('menu__links--show');
    document.body.classList.toggle('no-scroll', isOpen);
    });
}
});
