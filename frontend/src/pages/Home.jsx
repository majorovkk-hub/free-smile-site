import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Award, Cpu, UserCheck, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { services, benefits, beforeAfter, testimonials, blogPosts, quizQuestions } from '../mock';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [showStickyBooking, setShowStickyBooking] = useState(false);
  const [showLeadCapture, setShowLeadCapture] = useState(false);
  const [leadData, setLeadData] = useState({ name: '', phone: '', email: '' });
  const [submittingQuiz, setSubmittingQuiz] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowStickyBooking(true);
    }, 30000); // 30 seconds

    return () => clearTimeout(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % beforeAfter.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + beforeAfter.length) % beforeAfter.length);
  };

  const handleQuizAnswer = (answer) => {
    setQuizAnswers([...quizAnswers, answer]);
    if (quizStep < quizQuestions.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      // Quiz completed - show lead capture form
      setShowLeadCapture(true);
    }
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    setSubmittingQuiz(true);

    try {
      // Calculate recommended service based on answers
      const recommendedService = calculateRecommendedService(quizAnswers);
      
      await axios.post(`${API}/quiz-results`, {
        ...leadData,
        answers: quizAnswers,
        recommended_service: recommendedService
      });
      
      toast.success('Дякуємо! Наш менеджер зв\'яжеться з вами найближчим часом з персональною рекомендацією.');
      
      // Reset quiz
      setQuizStep(0);
      setQuizAnswers([]);
      setShowLeadCapture(false);
      setLeadData({ name: '', phone: '', email: '' });
    } catch (error) {
      console.error('Error submitting quiz:', error);
      toast.error('Виникла помилка. Будь ласка, спробуйте ще раз.');
    } finally {
      setSubmittingQuiz(false);
    }
  };

  const calculateRecommendedService = (answers) => {
    // Simple logic to determine recommended service
    const points = { veneers: 0, implants: 0, aligners: 0, therapy: 0 };
    answers.forEach(answer => {
      if (answer.points) {
        Object.keys(answer.points).forEach(key => {
          if (points[key] !== undefined) {
            points[key] += answer.points[key];
          }
        });
      }
    });
    
    const maxService = Object.keys(points).reduce((a, b) => points[a] > points[b] ? a : b);
    const serviceNames = {
      veneers: 'Вініри',
      implants: 'Імплантація',
      aligners: 'Елайнери',
      therapy: 'Терапія'
    };
    
    return serviceNames[maxService] || 'Консультація';
  };

  const getBenefitIcon = (iconName) => {
    const icons = {
      'award': Award,
      'cpu': Cpu,
      'user-check': UserCheck,
      'shield-check': ShieldCheck
    };
    const Icon = icons[iconName] || Award;
    return <Icon size={40} className="text-[var(--interactive-base)]" />;
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center bg-[var(--bg-subtle)]">
        <div className="container-custom w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="hero-large mb-6">
                Free Smile – свобода посміхатися впевнено!
              </h1>
              <p className="body-large text-[var(--text-secondary)] mb-8 max-w-xl">
                Преміум стоматологічна клініка з 10+ роками досвіду. Спеціалізуємось на імплантології та естетичній стоматології.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contacts" className="btn-primary-filled">
                  Записатися на консультацію
                </Link>
                <Link to="/services" className="btn-primary">
                  Наші послуги
                </Link>
              </div>
            </div>
            <div className="relative h-[500px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800"
                alt="Free Smile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-1 mb-4">Наші послуги</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl mx-auto">
              Комплексний підхід до здоров'я та краси вашої посмішки
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.id}`}
                className="service-card group bg-white border border-[var(--border-light)] overflow-hidden"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="heading-3 mb-2">{service.title}</h3>
                  <p className="body-regular text-[var(--text-secondary)] mb-4">
                    {service.shortDesc}
                  </p>
                  <div className="flex items-center gap-2 text-[var(--interactive-base)] font-medium">
                    Дізнатися більше
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-[var(--bg-secondary)]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-1 mb-4">Чому обирають Free Smile</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 mb-4 bg-white border border-[var(--border-medium)]">
                  {getBenefitIcon(benefit.icon)}
                </div>
                <h3 className="heading-3 mb-2">{benefit.title}</h3>
                <p className="body-regular text-[var(--text-secondary)]">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-1 mb-4">Результати наших пацієнтів</h2>
            <p className="body-large text-[var(--text-secondary)]">
              Трансформації, які говорять самі за себе
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="body-small text-center mb-2 font-medium">ДО</p>
                  <img
                    src={beforeAfter[currentSlide].before}
                    alt="До лікування"
                    className="w-full h-96 object-cover"
                  />
                </div>
                <div>
                  <p className="body-small text-center mb-2 font-medium">ПІСЛЯ</p>
                  <img
                    src={beforeAfter[currentSlide].after}
                    alt="Після лікування"
                    className="w-full h-96 object-cover"
                  />
                </div>
              </div>
              <div className="mt-6 text-center">
                <span className="badge">{beforeAfter[currentSlide].service}</span>
                <p className="body-regular text-[var(--text-secondary)] mt-2">
                  {beforeAfter[currentSlide].description}
                </p>
              </div>
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/3 -translate-y-1/2 w-12 h-12 bg-white border border-[var(--border-medium)] flex items-center justify-center hover:bg-[var(--interactive-base)] hover:text-white transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/3 -translate-y-1/2 w-12 h-12 bg-white border border-[var(--border-medium)] flex items-center justify-center hover:bg-[var(--interactive-base)] hover:text-white transition-colors"
                aria-label="Next"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-[var(--bg-subtle)]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-1 mb-4">Відгуки пацієнтів</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white p-8 border border-[var(--border-light)]">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-medium">{testimonial.name}</h4>
                    <div className="star-rating flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="body-regular text-[var(--text-secondary)] mb-4">
                  {testimonial.text}
                </p>
                <span className="badge">{testimonial.service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quiz Section */}
      <section className="section-padding bg-[var(--interactive-base)] text-white">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="heading-1 mb-4">Яка процедура вам підходить?</h2>
            <p className="body-large mb-8">
              Пройдіть швидкий тест і отримайте персональну рекомендацію
            </p>
            
            {!showLeadCapture && quizStep < quizQuestions.length && (
              <div className="bg-white text-[var(--text-primary)] p-8">
                <h3 className="heading-3 mb-6">
                  {quizQuestions[quizStep].question}
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  {quizQuestions[quizStep].options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuizAnswer(option)}
                      className="btn-primary w-full"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
                <p className="body-small mt-4 text-[var(--text-secondary)]">
                  Крок {quizStep + 1} з {quizQuestions.length}
                </p>
              </div>
            )}

            {showLeadCapture && (
              <div className="bg-white text-[var(--text-primary)] p-8">
                <h3 className="heading-3 mb-6">
                  Залишіть свої контакти для отримання результатів
                </h3>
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
                      placeholder="Email (необов'язково)"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submittingQuiz}
                    className="btn-primary-filled w-full"
                  >
                    {submittingQuiz ? 'Відправка...' : 'Отримати рекомендацію'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex justify-between items-center mb-12">
            <h2 className="heading-1">Корисні статті</h2>
            <Link to="/blog" className="flex items-center gap-2 text-[var(--interactive-base)] font-medium">
              Всі статті
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link key={post.id} to={`/blog/${post.id}`} className="group">
                <div className="overflow-hidden mb-4">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="badge mb-2">{post.category}</span>
                <h3 className="heading-3 mb-2 group-hover:text-[var(--interactive-base)] transition-colors">
                  {post.title}
                </h3>
                <p className="body-regular text-[var(--text-secondary)] mb-2">
                  {post.excerpt}
                </p>
                <p className="body-small text-[var(--text-light)]">
                  {post.date} • {post.readTime}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Feed Section (UI Only) */}
      <section className="section-padding-small bg-[var(--bg-secondary)]">
        <div className="container-custom">
          <div className="text-center mb-8">
            <h2 className="heading-2 mb-2">Слідкуйте за нами в Instagram</h2>
            <a
              href="https://instagram.com/freesmile"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--interactive-base)] font-medium"
            >
              @freesmile
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-gray-200">
                <img
                  src={`https://images.unsplash.com/photo-${1606811971618 + i * 1000}?w=400`}
                  alt={`Instagram ${i}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Booking Widget */}
      {showStickyBooking && (
        <div className={`sticky-booking ${showStickyBooking ? 'visible' : ''}`}>
          <div className="container-custom flex items-center justify-between">
            <p className="body-regular font-medium">
              Готові до змін? Запишіться на безкоштовну консультацію
            </p>
            <Link to="/contacts" className="btn-primary bg-white text-[var(--interactive-base)] border-white hover:bg-[var(--bg-secondary)]">
              Записатися
            </Link>
            <button
              onClick={() => setShowStickyBooking(false)}
              className="text-white hover:opacity-70"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
