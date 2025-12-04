// Carrusel para categorías con botones de navegación
document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.getElementById('cat-carousel');
  const prevBtn = document.querySelector('.carousel-btn--prev');
  const nextBtn = document.querySelector('.carousel-btn--next');

  if (!carousel || !prevBtn || !nextBtn) return;

  const scrollAmount = 320; // Ancho de cada tarjeta + gap

  // Navegación con botones
  prevBtn.addEventListener('click', () => {
    carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });

  // Actualizar estado de los botones
  const updateButtonStates = () => {
    const isAtStart = carousel.scrollLeft <= 0;
    const isAtEnd = carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 1;
    
    prevBtn.disabled = isAtStart;
    nextBtn.disabled = isAtEnd;
  };

  // Escuchar cambios en el scroll
  carousel.addEventListener('scroll', updateButtonStates);
  updateButtonStates(); // Estado inicial

  // Soporte para navegación con teclado
  carousel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  });
});

// Función para manejar clics en categorías
document.addEventListener('click', (e) => {
  const catCard = e.target.closest('.cat');
  if (!catCard) return;

  const category = catCard.dataset.cat;
  if (category) {
    window.location.href = `catalogo.html?cat=${encodeURIComponent(category)}`;
  }
});