import React, { useState } from 'react';
import { prices } from '../mock';
import { Download, Check } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Prices = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [calculatorValues, setCalculatorValues] = useState({
    service: 'veneers',
    quantity: 1,
    type: 'premium'
  });
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadData, setLeadData] = useState({ name: '', phone: '', email: '' });
  const [submitting, setSubmitting] = useState(false);

  const priceList = {
    veneers: { basic: 8000, premium: 15000, ultra: 18000 },
    implants: { basic: 25000, premium: 35000, ultra: 38000 },
    aligners: { basic: 65000, premium: 85000, ultra: 120000 },
    surgery: { basic: 3000, premium: 15000, ultra: 25000 }
  };

  const calculateTotal = () => {
    const basePrice = priceList[calculatorValues.service][calculatorValues.type];
    return basePrice * calculatorValues.quantity;
  };

  const handleGetQuote = () => {
    setShowLeadForm(true);
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const serviceNames = {
        veneers: 'Вініри',
        implants: 'Імплантація',
        aligners: 'Елайнери',
        surgery: 'Хірургія'
      };

      await axios.post(`${API}/calculator-leads`, {
        ...leadData,
        service: serviceNames[calculatorValues.service],
        quantity: calculatorValues.quantity,
        type: calculatorValues.type,
        calculated_price: calculateTotal()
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

  const filteredPrices = selectedCategory === 'all'
    ? prices
    : prices.filter(p => p.category === selectedCategory);

  return (
    <div className="prices-page">
      {/* Hero */}
      <section className="section-padding bg-[var(--bg-subtle)]">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="hero-large mb-6">Ціни на послуги</h1>
            <p className="body-large text-[var(--text-secondary)]">
              Прозоре ціноутворення без прихованих платежів. Розстрочка та індивідуальні плани оплати.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="section-padding bg-[var(--interactive-base)] text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="heading-1 mb-8 text-center">Калькулятор вартості</h2>
            <div className="bg-white text-[var(--text-primary)] p-8">
              <div className="space-y-6">
                <div className="form-group">
                  <label className="form-label">Оберіть послугу</label>
                  <select
                    value={calculatorValues.service}
                    onChange={(e) => setCalculatorValues({ ...calculatorValues, service: e.target.value })}
                    className="form-select"
                  >
                    <option value="veneers">Вініри</option>
                    <option value="implants">Імплантація</option>
                    <option value="aligners">Елайнери</option>
                    <option value="surgery">Хірургія</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Кількість</label>
                  <input
                    type="number"
                    min="1"
                    max="32"
                    value={calculatorValues.quantity}
                    onChange={(e) => setCalculatorValues({ ...calculatorValues, quantity: parseInt(e.target.value) || 1 })}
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
                    <span className="price-tag">{calculateTotal().toLocaleString()} грн</span>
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

      {/* Price List */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex justify-between items-center mb-8">
            <h2 className="heading-1">Прайс-лист</h2>
            <button className="btn-primary flex items-center gap-2">
              <Download size={16} />
              Завантажити PDF
            </button>
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 mb-8 flex-wrap">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-6 py-2 border transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[var(--interactive-base)] text-white border-[var(--interactive-base)]'
                  : 'bg-white text-[var(--text-primary)] border-[var(--border-medium)] hover:border-[var(--interactive-base)]'
              }`}
            >
              Всі послуги
            </button>
            {prices.map((cat) => (
              <button
                key={cat.category}
                onClick={() => setSelectedCategory(cat.category)}
                className={`px-6 py-2 border transition-colors ${
                  selectedCategory === cat.category
                    ? 'bg-[var(--interactive-base)] text-white border-[var(--interactive-base)]'
                    : 'bg-white text-[var(--text-primary)] border-[var(--border-medium)] hover:border-[var(--interactive-base)]'
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>

          {/* Price Tables */}
          <div className="space-y-8">
            {filteredPrices.map((category, index) => (
              <div key={index} className="border border-[var(--border-light)] overflow-hidden">
                <div className="bg-[var(--bg-secondary)] px-6 py-4 border-b border-[var(--border-light)]">
                  <h3 className="heading-3">{category.category}</h3>
                </div>
                <div className="divide-y divide-[var(--border-light)]">
                  {category.items.map((item, idx) => (
                    <div key={idx} className="px-6 py-4 flex justify-between items-center hover:bg-[var(--bg-subtle)] transition-colors">
                      <span className="body-regular">{item.name}</span>
                      <span className="font-medium text-lg">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Options */}
      <section className="section-padding bg-[var(--bg-secondary)]">
        <div className="container-custom">
          <h2 className="heading-1 mb-12 text-center">Варіанти оплати</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8">
              <div className="w-16 h-16 bg-[var(--interactive-base)] flex items-center justify-center mb-6">
                <Check size={32} className="text-white" />
              </div>
              <h3 className="heading-3 mb-4">Повна оплата</h3>
              <p className="body-regular text-[var(--text-secondary)] mb-4">
                Одноразова оплата з можливістю отримати знижку до 10%.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 body-small">
                  <Check size={16} className="text-[var(--interactive-base)]" />
                  Знижка до 10%
                </li>
                <li className="flex items-center gap-2 body-small">
                  <Check size={16} className="text-[var(--interactive-base)]" />
                  Без переплат
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 border-2 border-[var(--interactive-base)] relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[var(--interactive-base)] text-white px-4 py-1 text-sm font-medium">
                Популярно
              </div>
              <div className="w-16 h-16 bg-[var(--interactive-base)] flex items-center justify-center mb-6">
                <Check size={32} className="text-white" />
              </div>
              <h3 className="heading-3 mb-4">Розстрочка 0%</h3>
              <p className="body-regular text-[var(--text-secondary)] mb-4">
                Розстрочка без переплати від наших банків-партнерів.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 body-small">
                  <Check size={16} className="text-[var(--interactive-base)]" />
                  До 24 місяців
                </li>
                <li className="flex items-center gap-2 body-small">
                  <Check size={16} className="text-[var(--interactive-base)]" />
                  Без переплати
                </li>
                <li className="flex items-center gap-2 body-small">
                  <Check size={16} className="text-[var(--interactive-base)]" />
                  Швидке схвалення
                </li>
              </ul>
            </div>

            <div className="bg-white p-8">
              <div className="w-16 h-16 bg-[var(--interactive-base)] flex items-center justify-center mb-6">
                <Check size={32} className="text-white" />
              </div>
              <h3 className="heading-3 mb-4">Частинами</h3>
              <p className="body-regular text-[var(--text-secondary)] mb-4">
                Гнучка схема оплати по етапах лікування.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 body-small">
                  <Check size={16} className="text-[var(--interactive-base)]" />
                  Індивідуальний графік
                </li>
                <li className="flex items-center gap-2 body-small">
                  <Check size={16} className="text-[var(--interactive-base)]" />
                  Оплата по етапах
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-1 mb-6">Потрібен точний розрахунок?</h2>
            <p className="body-large text-[var(--text-secondary)] mb-8">
              Запишіться на безкоштовну консультацію, і ми складемо персональний план лікування з детальною вартістю.
            </p>
            <a href="/contacts" className="btn-primary-filled">
              Записатись на консультацію
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Prices;