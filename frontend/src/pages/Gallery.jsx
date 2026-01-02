import React, { useState } from 'react';
import { beforeAfter } from '../mock';
import { ChevronLeft, ChevronRight, Filter } from 'lucide-react';

const Gallery = () => {
  const [filter, setFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [comparisonSlider, setComparisonSlider] = useState(50);

  const categories = ['all', 'Вініри', 'Імплантація', 'Елайнери'];

  const filteredResults = filter === 'all'
    ? beforeAfter
    : beforeAfter.filter(item => item.service === filter);

  return (
    <div className="gallery-page">
      {/* Hero */}
      <section className="section-padding bg-[var(--bg-subtle)]">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="hero-large mb-6">Галерея результатів</h1>
            <p className="body-large text-[var(--text-secondary)]">
              Реальні трансформації наших пацієнтів. Кожна посмішка - це історія успіху.
            </p>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-white border-y border-[var(--border-light)]">
        <div className="container-custom">
          <div className="flex items-center gap-4 flex-wrap">
            <Filter size={20} className="text-[var(--text-secondary)]" />
            <div className="flex gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-6 py-2 border transition-colors ${
                    filter === cat
                      ? 'bg-[var(--interactive-base)] text-white border-[var(--interactive-base)]'
                      : 'bg-white text-[var(--text-primary)] border-[var(--border-medium)] hover:border-[var(--interactive-base)]'
                  }`}
                >
                  {cat === 'all' ? 'Всі' : cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredResults.map((item) => (
              <div
                key={item.id}
                className="group cursor-pointer"
                onClick={() => setSelectedImage(item)}
              >
                <div className="relative overflow-hidden mb-4">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="relative">
                      <img
                        src={item.before}
                        alt="До"
                        className="w-full h-64 object-cover transition-transform group-hover:scale-105"
                      />
                      <span className="absolute top-2 left-2 bg-black/70 text-white px-3 py-1 text-xs">
                        ДО
                      </span>
                    </div>
                    <div className="relative">
                      <img
                        src={item.after}
                        alt="Після"
                        className="w-full h-64 object-cover transition-transform group-hover:scale-105"
                      />
                      <span className="absolute top-2 right-2 bg-[var(--interactive-base)] text-white px-3 py-1 text-xs">
                        ПІСЛЯ
                      </span>
                    </div>
                  </div>
                </div>
                <span className="badge mb-2">{item.service}</span>
                <p className="body-regular text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="max-w-6xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white text-4xl hover:opacity-70"
            >
              ×
            </button>
            
            <div className="bg-white p-8">
              <h3 className="heading-2 mb-4">{selectedImage.service}</h3>
              <p className="body-regular text-[var(--text-secondary)] mb-6">
                {selectedImage.description}
              </p>
              
              {/* Interactive Comparison Slider */}
              <div className="relative w-full h-[600px] overflow-hidden">
                <img
                  src={selectedImage.after}
                  alt="Після"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${comparisonSlider}%` }}
                >
                  <img
                    src={selectedImage.before}
                    alt="До"
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ width: '100vw', maxWidth: 'none' }}
                  />
                </div>
                <div
                  className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize"
                  style={{ left: `${comparisonSlider}%` }}
                  onMouseDown={(e) => {
                    const handleMove = (moveEvent) => {
                      const rect = e.currentTarget.parentElement.getBoundingClientRect();
                      const x = moveEvent.clientX - rect.left;
                      const percentage = (x / rect.width) * 100;
                      setComparisonSlider(Math.max(0, Math.min(100, percentage)));
                    };
                    const handleUp = () => {
                      document.removeEventListener('mousemove', handleMove);
                      document.removeEventListener('mouseup', handleUp);
                    };
                    document.addEventListener('mousemove', handleMove);
                    document.addEventListener('mouseup', handleUp);
                  }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <ChevronLeft size={16} className="absolute left-1" />
                    <ChevronRight size={16} className="absolute right-1" />
                  </div>
                </div>
                <span className="absolute top-4 left-4 bg-black/70 text-white px-4 py-2">
                  ДО
                </span>
                <span className="absolute top-4 right-4 bg-[var(--interactive-base)] text-white px-4 py-2">
                  ПІСЛЯ
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="section-padding bg-[var(--interactive-base)] text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-1 mb-6">Хочете такий же результат?</h2>
            <p className="body-large mb-8">
              Запишіться на безкоштовну консультацію та отримайте персональний план лікування
            </p>
            <a
              href="/contacts"
              className="btn-primary bg-white text-[var(--interactive-base)] border-white hover:bg-[var(--bg-secondary)]"
            >
              Записатись на консультацію
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;