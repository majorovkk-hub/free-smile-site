import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contacts = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await axios.post(`${API}/appointments`, formData);
      toast.success('Дякуємо за заявку! Наш менеджер зв\'яжеться з вами найближчим часом.');
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: '',
        date: '',
        time: '',
        message: ''
      });
    } catch (error) {
      console.error('Error submitting appointment:', error);
      toast.error('Виникла помилка. Будь ласка, спробуйте ще раз або зателефонуйте нам.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="contacts-page">
      {/* Hero */}
      <section className="section-padding bg-[var(--bg-subtle)]">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="hero-large mb-6">Контакти</h1>
            <p className="body-large text-[var(--text-secondary)]">
              Зв'яжіться з нами зручним для вас способом. Ми відповімо на всі ваші питання та допоможемо обрати оптимальний час для візиту.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="heading-2 mb-6">Записатися на прийом</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="form-group">
                  <label className="form-label">Ім'я *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="Введіть ваше ім'я"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Телефон *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="+38 (0__) ___-__-__"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="your@email.com"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Послуга</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="">Оберіть послугу</option>
                    <option value="veneers">Вініри</option>
                    <option value="implants">Імплантація</option>
                    <option value="aligners">Елайнери</option>
                    <option value="surgery">Хірургія</option>
                    <option value="kids">Дитяча стоматологія</option>
                    <option value="consultation">Консультація</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="form-group">
                    <label className="form-label">Бажана дата</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Бажаний час</label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="form-select"
                    >
                      <option value="">Оберіть час</option>
                      <option value="09:00">09:00</option>
                      <option value="10:00">10:00</option>
                      <option value="11:00">11:00</option>
                      <option value="12:00">12:00</option>
                      <option value="14:00">14:00</option>
                      <option value="15:00">15:00</option>
                      <option value="16:00">16:00</option>
                      <option value="17:00">17:00</option>
                      <option value="18:00">18:00</option>
                      <option value="19:00">19:00</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Повідомлення</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="form-textarea"
                    placeholder="Розкажіть про вашу проблему або побажання..."
                    rows="4"
                  ></textarea>
                </div>

                <button type="submit" disabled={submitting} className="btn-primary-filled w-full flex items-center justify-center gap-2">
                  <Send size={16} />
                  {submitting ? 'Відправлення...' : 'Відправити заявку'}
                </button>

                <p className="body-small text-[var(--text-secondary)]">
                  * Поля обов'язкові для заповнення
                </p>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="heading-2 mb-6">Контактна інформація</h2>
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[var(--interactive-base)] flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Адреса</h3>
                    <p className="body-regular text-[var(--text-secondary)]">
                      вул. Хрещатик 10,<br />
                      Київ, Україна, 01001
                    </p>
                    <a href="#map" className="text-[var(--interactive-base)] body-small hover:underline">
                      Як до нас дістатися →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[var(--interactive-base)] flex items-center justify-center flex-shrink-0">
                    <Phone size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Телефон</h3>
                    <a href="tel:+380671234567" className="body-regular text-[var(--interactive-base)] hover:underline block">
                      +38 (067) 123-45-67
                    </a>
                    <a href="tel:+380441234567" className="body-regular text-[var(--text-secondary)] hover:text-[var(--interactive-base)]">
                      +38 (044) 123-45-67
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[var(--interactive-base)] flex items-center justify-center flex-shrink-0">
                    <Mail size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Email</h3>
                    <a href="mailto:info@freesmile.ua" className="body-regular text-[var(--interactive-base)] hover:underline block">
                      info@freesmile.ua
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[var(--interactive-base)] flex items-center justify-center flex-shrink-0">
                    <Clock size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-2">Години роботи</h3>
                    <div className="space-y-1 body-regular text-[var(--text-secondary)]">
                      <p>Понеділок - П'ятниця: 9:00 - 20:00</p>
                      <p>Субота: 10:00 - 18:00</p>
                      <p className="text-[var(--text-light)]">Неділя: Вихідний</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Messengers */}
              <div className="bg-[var(--bg-subtle)] p-6">
                <h3 className="heading-3 mb-4">Напишіть нам</h3>
                <div className="flex gap-4">
                  <a
                    href="https://t.me/freesmile"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-primary text-center"
                  >
                    Telegram
                  </a>
                  <a
                    href="viber://chat?number=%2B380671234567"
                    className="flex-1 btn-primary text-center"
                  >
                    Viber
                  </a>
                  <a
                    href="https://wa.me/380671234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-primary text-center"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section id="map" className="h-[500px] bg-gray-200">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2540.3616405754753!2d30.522499315739405!3d50.45035977947538!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4ce563db1c0d3%3A0x5c00cd1e1c1d5b1!2z0KXRgNC10YnQsNGC0LjQuiwg0JrQuNGX0LIsIDAyMDAw!5e0!3m2!1suk!2sua!4v1234567890123"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Free Smile Location"
        ></iframe>
      </section>

      {/* Directions */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="heading-1 mb-8 text-center">Як до нас дістатися</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[var(--interactive-base)] text-white flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                M
              </div>
              <h3 className="heading-3 mb-2">Метро</h3>
              <p className="body-regular text-[var(--text-secondary)]">
                Станція "Майдан Незалежності"<br />
                5 хвилин пішки
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[var(--interactive-base)] text-white flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                🚗
              </div>
              <h3 className="heading-3 mb-2">Авто</h3>
              <p className="body-regular text-[var(--text-secondary)]">
                Паркування поряд з клінікою<br />
                Перші 2 години безкоштовно
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[var(--interactive-base)] text-white flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                🚌
              </div>
              <h3 className="heading-3 mb-2">Громадський транспорт</h3>
              <p className="body-regular text-[var(--text-secondary)]">
                Автобуси: 24, 55, 62<br />
                Тролейбуси: 11, 16
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contacts;
