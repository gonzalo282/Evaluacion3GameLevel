import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const categories = [
  { id: 'consolas', name: 'Consolas', className: 'cat--consolas' },
  { id: 'accesorios', name: 'Accesorios', className: 'cat--accesorios' },
  { id: 'computadores', name: 'Computadores Gamers', className: 'cat--computadores' },
  { id: 'sillas', name: 'Sillas Gamers', className: 'cat--sillas' },
  { id: 'mouse', name: 'Mouse', className: 'cat--mouse' },
  { id: 'mousepad', name: 'Mousepad', className: 'cat--mousepad' },
  { id: 'juegos', name: 'Juegos de Mesa', className: 'cat--juegos' },
  { id: 'poleras', name: 'Poleras Personalizadas', className: 'cat--poleras' },
  { id: 'polerones', name: 'Polerones Gamers Personalizados', className: 'cat--polerones' }
];

export default function Categories() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const carousel = carouselRef.current;
    const prevBtn = document.querySelector('.carousel-btn--prev') as HTMLButtonElement;
    const nextBtn = document.querySelector('.carousel-btn--next') as HTMLButtonElement;

    if (!carousel || !prevBtn || !nextBtn) return;

    const scrollAmount = 320;

    const handlePrevClick = () => {
      carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    };

    const handleNextClick = () => {
      carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    };

    const updateButtonStates = () => {
      const isAtStart = carousel.scrollLeft <= 0;
      const isAtEnd = carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 1;
      
      prevBtn.disabled = isAtStart;
      nextBtn.disabled = isAtEnd;
    };

    prevBtn.addEventListener('click', handlePrevClick);
    nextBtn.addEventListener('click', handleNextClick);
    carousel.addEventListener('scroll', updateButtonStates);

    updateButtonStates();

    return () => {
      prevBtn.removeEventListener('click', handlePrevClick);
      nextBtn.removeEventListener('click', handleNextClick);
      carousel.removeEventListener('scroll', updateButtonStates);
    };
  }, []);

  const handleCategoryClick = (categoryName: string) => {
    navigate(`/catalog?cat=${encodeURIComponent(categoryName)}`);
  };

  return (
    <section id="categorias" className="section categorias">
      <h2 className="section__title">Categorías</h2>

      <div className="carousel-wrap" data-carousel="cats">
        <button className="carousel-btn carousel-btn--prev" aria-label="Anterior" title="Anterior">‹</button>

        <div className="carousel" id="cat-carousel" ref={carouselRef}>
          {categories.map(category => (
            <article 
              key={category.id}
              className={`card cat ${category.className}`} 
              data-cat={category.name}
              onClick={() => handleCategoryClick(category.name)}
              tabIndex={0}
              role="button"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCategoryClick(category.name);
                }
              }}
            >
              <h3 className="card__title">{category.name}</h3>
            </article>
          ))}
        </div>

        <button className="carousel-btn carousel-btn--next" aria-label="Siguiente" title="Siguiente">›</button>
      </div>
    </section>
  );
}