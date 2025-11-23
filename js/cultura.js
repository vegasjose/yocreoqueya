function toggleText(id) {
  const section = document.getElementById(id);
  const paragraph = section.querySelector('p');
  const button = section.querySelector('button');

  if (paragraph.style.display === 'none' || paragraph.style.display === '') {
    paragraph.style.display = 'block';
    button.textContent = 'Ver menos';
  } else {
    paragraph.style.display = 'none';
    button.textContent = 'Ver más';
  }

const carruseles = {};

function moverCarrusel(id, direccion) {
  const carrusel = document.getElementById(id);
  const imagenes = carrusel.querySelectorAll('img');
  if (!carruseles[id]) carruseles[id] = 0;

  carruseles[id] = (carruseles[id] + direccion + imagenes.length) % imagenes.length;
  carrusel.style.transform = `translateX(-${carruseles[id] * 100}%)`;
}

}