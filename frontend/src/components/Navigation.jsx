import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/services', label: t('nav.services') },
    { path: '/gallery', label: t('nav.gallery') },
    { path: '/prices', label: t('nav.prices') },
    { path: '/blog', label: t('nav.blog') },
    { path: '/contacts', label: t('nav.contacts') }
  ];

  const isActive = (path) => location.pathname === path;

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <nav className="bg-white border-b border-[var(--border-light)] sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo with Text */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img 
              src="/free-smile-logo.png" 
              alt="Free Smile Logo" 
              className="h-12 w-auto object-contain"
            />
            <span className="text-xl md:text-2xl font-bold" style={{ fontFamily: 'Unbounded, sans-serif', color: 'var(--text-primary)' }}>
              Free Smile
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative py-2 text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? 'text-[var(--interactive-base)]'
                    : 'text-[var(--text-primary)] hover:text-[var(--interactive-base)]'
                }`}
                style={{ fontFamily: 'Manrope, sans-serif' }}
              >
                {link.label}
                {isActive(link.path) && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[var(--interactive-base)]"></span>
                )}
              </Link>
            ))}
          </div>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+380671234567" className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--interactive-base)] transition-colors">
              <Phone size={16} />
              +38 (067) 123-45-67
            </a>
            
            {/* Language Switcher */}
            <div className="flex items-center gap-1 border-l border-[var(--border-light)] pl-4">
              <Globe size={16} className="text-[var(--text-secondary)]" />
              <button
                onClick={() => changeLanguage('uk')}
                className={`px-2 py-1 text-sm font-medium transition-colors ${
                  i18n.language === 'uk'
                    ? 'text-[var(--interactive-base)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--interactive-base)]'
                }`}
              >
                UA
              </button>
              <span className="text-[var(--text-secondary)]">|</span>
              <button
                onClick={() => changeLanguage('en')}
                className={`px-2 py-1 text-sm font-medium transition-colors ${
                  i18n.language === 'en'
                    ? 'text-[var(--interactive-base)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--interactive-base)]'
                }`}
              >
                EN
              </button>
            </div>
            
            <Link to="/contacts" className="btn-primary-filled">
              {t('common.bookAppointment')}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-[var(--border-light)]">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`py-2 text-sm font-medium ${
                    isActive(link.path)
                      ? 'text-[var(--interactive-base)]'
                      : 'text-[var(--text-primary)]'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-[var(--border-light)]">
                <a href="tel:+380671234567" className="flex items-center gap-2 text-sm text-[var(--text-secondary)] mb-4">
                  <Phone size={16} />
                  +38 (067) 123-45-67
                </a>
                
                {/* Mobile Language Switcher */}
                <div className="flex items-center gap-2 mb-4">
                  <Globe size={16} className="text-[var(--text-secondary)]" />
                  <button
                    onClick={() => changeLanguage('uk')}
                    className={`px-3 py-1 text-sm font-medium transition-colors ${
                      i18n.language === 'uk'
                        ? 'text-[var(--interactive-base)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--interactive-base)]'
                    }`}
                  >
                    UA
                  </button>
                  <span className="text-[var(--text-secondary)]">|</span>
                  <button
                    onClick={() => changeLanguage('en')}
                    className={`px-3 py-1 text-sm font-medium transition-colors ${
                      i18n.language === 'en'
                        ? 'text-[var(--interactive-base)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--interactive-base)]'
                    }`}
                  >
                    EN
                  </button>
                </div>
                
                <Link to="/contacts" className="btn-primary-filled w-full" onClick={() => setIsOpen(false)}>
                  {t('common.bookAppointment')}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;