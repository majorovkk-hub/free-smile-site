import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { services, faqData } from '../mock';
import { ArrowRight, Check } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const service = services.find(s => s.id === serviceId);
  const [calculatorValues, setCalculatorValues] = useState({ teeth: 1, type: 'basic' });
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadData, setLeadData] = useState({ name: '', phone: '', email: '' });
  const [submitting, setSubmitting] = useState(false);

  if (!service) {
    return (
      <div className="container-custom section-padding text-center">
        <h1 className="heading-1 mb-4">Послугу не знайдено</h1>
        <Link to="/services" className="btn-primary">
          Повернутися до послуг
        </Link>
      </div>
    );
  }

  const getServiceDetails = (id) => {
    const details = {
      veneers: {
        process: [
          'Консультація та 3D-моделювання посмішки',
          'Підготовка зубів (мінімальна обточка)',
          'Зняття цифрових відбитків',
          'Виготовлення керамічних вінірів (7-10 днів)',
          'Фіксація вінірів та підбір кольору'
        ],
        benefits: [
          'Посмішка мрії за 2 візити',
          'Безболісна процедура',
          'Природний вигляд',
          'Стійкість до фарбування',
          'Довговічність 15-20 років'
        ],
        prices: { basic: 8000, premium: 15000, ultra: 18000 }
      },
      implants: {
        process: [
          'Консультація і 3D комп\'ютерна томографія',
          'Планування імплантації',
          'Хірургічна установка імпланта',
          'Період остеоінтеграції (2-6 місяців)',
          'Установка коронки на імплант'
        ],
        benefits: [
          'Довічна гарантія',
          'Преміум системи (Nobel, Straumann)',
          'Безболісна процедура',
          'Повне відновлення функції',
          'Природний вигляд'
        ],
        prices: { basic: 25000, premium: 35000, ultra: 38000 }
      },
      aligners: {
        process: [
          'Консультація ортодонта',
          '3D-сканування та план лікування',
          'Виготовлення індивідуальних елайнерів',
          'Носіння елайнерів (22 години/добу)',
          'Регулярні контрольні огляди'
        ],
        benefits: [
          'Невидимі капи',
          'Можна знімати',
          'Комфортні в носінні',
          'Без обмежень в їжі',
          'Прогнозований результат'
        ],
        prices: { basic: 65000, premium: 85000, ultra: 120000 }
      },
      surgery: {
        process: [
          'Консультація хірурга',
          'Підготовка та обстеження',
          'Хірургічне втручання',
          'Реабілітаційний період',
          'Контрольні огляди'
        ],
        benefits: [
          'Сучасна анестезія',
          'Мінімальна травматизація',
          'Швидка реабілітація',
          'Досвідчені хірурги',
          'Сучасне обладнання'
        ],
        prices: { basic: 3000, premium: 15000, ultra: 25000 }
      },
      kids: {
        process: [
          'Знайомство з клінікою',
          'Психологічна підготовка',
          'Огляд та діагностика',
          'Лікування в ігровій формі',
          'Рекомендації батькам'
        ],
        benefits: [
          'Без страху та стресу',
          'Досвідчені дитячі стоматологи',
          'Ігрова кімната',
          'Подарунки за сміливість',
          'Профілактика карієсу'
        ],
        prices: { basic: 500, premium: 1500, ultra: 3000 }
      }
    };
    return details[id] || details.veneers;
  };

  const details = getServiceDetails(serviceId);

  const calculatePrice = () => {
    const basePrice = details.prices[calculatorValues.type] || 0;
    return basePrice * calculatorValues.teeth;
  };

  const handleGetQuote = () => {
    setShowLeadForm(true);
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await axios.post(`${API}/calculator-leads`, {
        ...leadData,
        service: service.title,
        quantity: calculatorValues.teeth,
        type: calculatorValues.type,
        calculated_price: calculatePrice()
      });

      toast.success('Дякуємо! Наш менеджер зв\'яжеться з вами для точного розрахунку.');
      setShowLeadForm(false);
      setLeadData({ name: '', phone: '', email: '' });
    } catch (error) {
      console.error('Error submitting calculator lead:', error);
      toast.error('Виникла помилка. Будь ласка, спробуйте ще раз.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="service-detail-page">
      {/* Hero */}
      <section className="section-padding bg-[var(--bg-subtle)]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="hero-large mb-6">{service.title}</h1>
              <p className="body-large text-[var(--text-secondary)] mb-8">
                {service.description}
              </p>
              <Link to="/contacts" className="btn-primary-filled">
                Записатися на консультацію
              </Link>
            </div>
            <div>
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="heading-1 mb-12 text-center">Етапи лікування</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {details.process.map((step, index) => (
              <div key={index} className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-[var(--interactive-base)] text-white flex items-center justify-center flex-shrink-0 font-bold">
                  {index + 1}
                </div>
                <div>
                  <p className="body-large">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-[var(--bg-secondary)]">
        <div className="container-custom">
          <h2 className="heading-1 mb-12 text-center">Переваги</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {details.benefits.map((benefit, index) => (
              <div key={index} className="flex gap-3 items-start bg-white p-6">
                <Check size={24} className="text-[var(--interactive-base)] flex-shrink-0" />
                <p className="body-regular">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <h2 className="heading-1 mb-8 text-center">Розрахунок вартості</h2>
            <div className="bg-[var(--bg-subtle)] p-8">
              <div className="space-y-6">
                <div className="form-group">
                  <label className="form-label">Кількість зубів</label>
                  <input
                    type="number"
                    min="1"
                    max="32"
                    value={calculatorValues.teeth}
                    onChange={(e) => setCalculatorValues({ ...calculatorValues, teeth: parseInt(e.target.value) || 1 })}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Тип процедури</label>
                  <select
                    value={calculatorValues.type}
                    onChange={(e) => setCalculatorValues({ ...calculatorValues, type: e.target.value })}
                    className="form-select"
                  >
                    <option value="basic">Стандарт</option>
                    <option value="premium">Преміум</option>
                    <option value="ultra">Ультра-преміум</option>
                  </select>
                </div>
                <div className="border-t border-[var(--border-light)] pt-6">
                  <div className="flex justify-between items-center mb-6">
                    <span className="body-large font-medium">Орієнтовна вартість:</span>
                    <span className="price-tag">{calculatePrice().toLocaleString()} грн</span>
                  </div>
                  
                  {!showLeadForm ? (
                    <button onClick={handleGetQuote} className="btn-primary-filled w-full">
                      Отримати точний розрахунок
                    </button>
                  ) : (
                    <form onSubmit={handleLeadSubmit} className="space-y-4">
                      <div className="form-group">
                        <input
                          type="text"
                          value={leadData.name}
                          onChange={(e) => setLeadData({ ...leadData, name: e.target.value })}
                          className="form-input"
                          placeholder="Ваше ім'я *"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <input
                          type="tel"
                          value={leadData.phone}
                          onChange={(e) => setLeadData({ ...leadData, phone: e.target.value })}
                          className="form-input"
                          placeholder="Телефон *"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <input
                          type="email"
                          value={leadData.email}
                          onChange={(e) => setLeadData({ ...leadData, email: e.target.value })}
                          className="form-input"
                          placeholder="Email"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="btn-primary-filled w-full"
                      >
                        {submitting ? 'Відправка...' : 'Відправити'}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-[var(--bg-secondary)]">
        <div className="container-custom">
          <h2 className="heading-1 mb-12 text-center">Часті запитання</h2>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqData.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-white border border-[var(--border-light)] px-6">
                  <AccordionTrigger className="body-large font-medium hover:text-[var(--interactive-base)] transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="body-regular text-[var(--text-secondary)] pt-2">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-[var(--interactive-base)] text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-1 mb-6">Готові почати?</h2>
            <p className="body-large mb-8">
              Запишіться на безкоштовну консультацію вже сьогодні
            </p>
            <Link
              to="/contacts"
              className="btn-primary bg-white text-[var(--interactive-base)] border-white hover:bg-[var(--bg-secondary)]"
            >
              Записатись
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;