import React from 'react';
import { Link } from 'react-router-dom';
import { services } from '../mock';
import { ArrowRight } from 'lucide-react';

const Services = () => {
  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="section-padding bg-[var(--bg-subtle)]">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="hero-large mb-6">Наші послуги</h1>
            <p className="body-large text-[var(--text-secondary)]">
              Комплексний підхід до здоров'я та краси вашої посмішки. Від естетичної стоматології до складних хірургічних втручань.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={service.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-[500px] object-cover"
                  />
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <h2 className="heading-1 mb-4">{service.title}</h2>
                  <p className="body-large text-[var(--text-secondary)] mb-4">
                    {service.description}
                  </p>
                  <p className="body-regular text-[var(--text-secondary)] mb-6">
                    {service.shortDesc}
                  </p>
                  <Link
                    to={`/services/${service.id}`}
                    className="btn-primary-filled inline-flex items-center gap-2"
                  >
                    Детальніше
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-[var(--interactive-base)] text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-1 mb-6">Не знаєте, яка процедура вам потрібна?</h2>
            <p className="body-large mb-8">
              Запишіться на безкоштовну консультацію, і наші лікарі підберуть оптимальний план лікування
            </p>
            <Link
              to="/contacts"
              className="btn-primary bg-white text-[var(--interactive-base)] border-white hover:bg-[var(--bg-secondary)]"
            >
              Записатися на консультацію
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;