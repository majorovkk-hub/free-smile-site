import React from 'react';
import { team } from '../mock';
import { Award, GraduationCap, Heart } from 'lucide-react';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="section-padding bg-[var(--bg-subtle)]">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="hero-large mb-6">Про Free Smile</h1>
            <p className="body-large text-[var(--text-secondary)]">
              Ми створюємо впевнені посмішки вже більше 10 років. Наша місія - повернути вам свободу посміхатися без обмежень.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-1 mb-6">Наша філософія</h2>
              <p className="body-large text-[var(--text-secondary)] mb-4">
                Free Smile - це не просто стоматологічна клініка. Це простір, де сучасна медицина поєднується з індивідуальним підходом до кожного пацієнта.
              </p>
              <p className="body-regular text-[var(--text-secondary)] mb-4">
                Ми віримо, що кожна людина заслуговує на впевнену посмішку. Тому ми використовуємо найсучасніше обладнання, працюємо з преміум матеріалами та постійно вдосконалюємо свої навички.
              </p>
              <p className="body-regular text-[var(--text-secondary)]">
                Наш підхід базується на трьох принципах: якість, безпека та комфорт. Ми не просто лікуємо зуби - ми створюємо посмішки, які змінюють життя.
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1629909615957-be38bd7b2069?w=800"
                alt="Free Smile клініка"
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-[var(--bg-secondary)]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-1 mb-4">Наша команда</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl mx-auto">
              Досвідчені лікарі з міжнародною сертифікацією
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.id} className="bg-white overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-80 object-cover"
                />
                <div className="p-6">
                  <h3 className="heading-3 mb-1">{member.name}</h3>
                  <p className="body-regular text-[var(--interactive-base)] mb-3">
                    {member.position}
                  </p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-start gap-2">
                      <Award size={16} className="text-[var(--text-secondary)] mt-1 flex-shrink-0" />
                      <p className="body-small text-[var(--text-secondary)]">
                        Досвід: {member.experience}
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <GraduationCap size={16} className="text-[var(--text-secondary)] mt-1 flex-shrink-0" />
                      <p className="body-small text-[var(--text-secondary)]">
                        {member.education}
                      </p>
                    </div>
                  </div>
                  <p className="body-regular text-[var(--text-secondary)]">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-1 mb-4">Сучасні технології</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl mx-auto">
              Ми інвестуємо в найкраще обладнання для точної діагностики та комфортного лікування
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: '3D комп\'ютерна томографія',
                description: 'Точна діагностика перед імплантацією та складними операціями',
                image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=600'
              },
              {
                title: 'Цифровий сканер',
                description: 'Створення 3D моделей без неприємних відбитків',
                image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600'
              },
              {
                title: 'Дентальний мікроскоп',
                description: 'Максимальна точність під час лікування каналів',
                image: 'https://images.unsplash.com/photo-1581594549595-35f6edc7b762?w=600'
              },
              {
                title: 'Лазерна стоматологія',
                description: 'Безболісне лікування без швів та набряків',
                image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600'
              },
              {
                title: 'CAD/CAM система',
                description: 'Виготовлення коронок та вінірів за 1 візит',
                image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600'
              },
              {
                title: 'Седація',
                description: 'Комфортне лікування для тих, хто боїться',
                image: 'https://images.unsplash.com/photo-1629909615957-be38bd7b2069?w=600'
              }
            ].map((tech, index) => (
              <div key={index} className="border border-[var(--border-light)] overflow-hidden">
                <img
                  src={tech.image}
                  alt={tech.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="heading-3 mb-2">{tech.title}</h3>
                  <p className="body-regular text-[var(--text-secondary)]">
                    {tech.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteering Section */}
      <section className="section-padding bg-[var(--bg-subtle)]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800"
                alt="Волонтерство"
                className="w-full h-[400px] object-cover"
              />
            </div>
            <div>
              <div className="inline-flex items-center justify-center w-16 h-16 mb-6 bg-white border border-[var(--border-medium)]">
                <Heart size={32} className="text-[var(--interactive-base)]" />
              </div>
              <h2 className="heading-1 mb-6">Соціальна відповідальність</h2>
              <p className="body-large text-[var(--text-secondary)] mb-4">
                Ми віримо, що якісна стоматологія має бути доступною для всіх. Тому регулярно проводимо безкоштовні консультації та лікування для соціально незахищених категорій населення.
              </p>
              <p className="body-regular text-[var(--text-secondary)] mb-6">
                Наша команда бере участь у благодійних проектах, допомагає дитячим будинкам та працює з ветеранами. Це наш внесок у створення здорового суспільства.
              </p>
              <a href="#" className="btn-primary">
                Дізнатися більше про наші проекти
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Virtual Tour Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-1 mb-4">Віртуальний тур клінікою</h2>
            <p className="body-large text-[var(--text-secondary)]">
              Познайомтеся з нашим простором комфорту та професіоналізму
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'https://images.unsplash.com/photo-1629909615957-be38bd7b2069?w=600',
              'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600',
              'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600',
              'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600'
            ].map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Клініка ${index + 1}`}
                className="w-full h-80 object-cover"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;