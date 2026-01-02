import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border-light)] mt-20">
      <div className="container-custom section-padding-small">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Unbounded, sans-serif' }}>
              Free Smile
            </h3>
            <p className="body-regular text-[var(--text-secondary)] mb-4">
              Свобода посміхатися впевнено. Преміум стоматологічна клініка з 10+ роками досвіду.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-[var(--border-medium)] flex items-center justify-center hover:bg-[var(--interactive-base)] hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-[var(--border-medium)] flex items-center justify-center hover:bg-[var(--interactive-base)] hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://t.me" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-[var(--border-medium)] flex items-center justify-center hover:bg-[var(--interactive-base)] hover:text-white transition-colors">
                <Send size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="heading-3 mb-4">Швидкі посилання</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="body-regular text-[var(--text-secondary)] hover:text-[var(--interactive-base)] transition-colors">Про клініку</Link></li>
              <li><Link to="/services" className="body-regular text-[var(--text-secondary)] hover:text-[var(--interactive-base)] transition-colors">Послуги</Link></li>
              <li><Link to="/gallery" className="body-regular text-[var(--text-secondary)] hover:text-[var(--interactive-base)] transition-colors">Галерея</Link></li>
              <li><Link to="/prices" className="body-regular text-[var(--text-secondary)] hover:text-[var(--interactive-base)] transition-colors">Ціни</Link></li>
              <li><Link to="/blog" className="body-regular text-[var(--text-secondary)] hover:text-[var(--interactive-base)] transition-colors">Блог</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="heading-3 mb-4">Послуги</h4>
            <ul className="space-y-2">
              <li><Link to="/services/veneers" className="body-regular text-[var(--text-secondary)] hover:text-[var(--interactive-base)] transition-colors">Вініри</Link></li>
              <li><Link to="/services/implants" className="body-regular text-[var(--text-secondary)] hover:text-[var(--interactive-base)] transition-colors">Імплантація</Link></li>
              <li><Link to="/services/aligners" className="body-regular text-[var(--text-secondary)] hover:text-[var(--interactive-base)] transition-colors">Елайнери</Link></li>
              <li><Link to="/services/surgery" className="body-regular text-[var(--text-secondary)] hover:text-[var(--interactive-base)] transition-colors">Хірургія</Link></li>
              <li><Link to="/services/kids" className="body-regular text-[var(--text-secondary)] hover:text-[var(--interactive-base)] transition-colors">Дитяча стоматологія</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="heading-3 mb-4">Контакти</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin size={20} className="text-[var(--interactive-base)] mt-1 flex-shrink-0" />
                <span className="body-regular text-[var(--text-secondary)]">
                  вул. Хрещатик 10, Київ, Україна
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={20} className="text-[var(--interactive-base)] flex-shrink-0" />
                <a href="tel:+380671234567" className="body-regular text-[var(--text-secondary)] hover:text-[var(--interactive-base)] transition-colors">
                  +38 (067) 123-45-67
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={20} className="text-[var(--interactive-base)] flex-shrink-0" />
                <a href="mailto:info@freesmile.ua" className="body-regular text-[var(--text-secondary)] hover:text-[var(--interactive-base)] transition-colors">
                  info@freesmile.ua
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock size={20} className="text-[var(--interactive-base)] mt-1 flex-shrink-0" />
                <span className="body-regular text-[var(--text-secondary)]">
                  Пн-Пт: 9:00 - 20:00<br />
                  Сб: 10:00 - 18:00<br />
                  Нд: Вихідний
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[var(--border-light)] mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="body-small text-[var(--text-light)]">
            © 2024 Free Smile. Всі права захищені.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="body-small text-[var(--text-light)] hover:text-[var(--interactive-base)] transition-colors">
              Політика конфіденційності
            </Link>
            <Link to="/terms" className="body-small text-[var(--text-light)] hover:text-[var(--interactive-base)] transition-colors">
              Умови використання
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;