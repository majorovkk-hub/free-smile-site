// Mock data for Free Smile Dental Clinic

export const services = [
  {
    id: 'veneers',
    title: 'Вініри',
    description: 'Естетична стоматологія для ідеальної посмішки',
    icon: 'smile',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800',
    shortDesc: 'Голлівудська посмішка за 2 відвідування'
  },
  {
    id: 'implants',
    title: 'Імплантація',
    description: 'Відновлення зубів на все життя',
    icon: 'activity',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800',
    shortDesc: 'Сучасні імплантаційні системи преміум-класу'
  },
  {
    id: 'aligners',
    title: 'Елайнери',
    description: 'Невидиме вирівнювання зубів',
    icon: 'layers',
    image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800',
    shortDesc: 'Комфортна альтернатива брекетам'
  },
  {
    id: 'surgery',
    title: 'Хірургія',
    description: 'Складні операції без болю',
    icon: 'scissors',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800',
    shortDesc: 'Сучасна анестезія та швидка реабілітація'
  },
  {
    id: 'kids',
    title: 'Дитяча стоматологія',
    description: 'Дбайливий підхід до маленьких пацієнтів',
    icon: 'heart',
    image: 'https://images.unsplash.com/photo-1598301257982-0cf014dabbcd?w=800',
    shortDesc: 'Психологічний підхід без страху'
  }
];

export const benefits = [
  {
    title: '10+ років досвіду',
    description: 'Тисячі успішних процедур та задоволених пацієнтів',
    icon: 'award'
  },
  {
    title: 'Сучасне обладнання',
    description: 'Новітні технології від провідних світових виробників',
    icon: 'cpu'
  },
  {
    title: 'Індивідуальний підхід',
    description: 'Персональний план лікування для кожного пацієнта',
    icon: 'user-check'
  },
  {
    title: 'Гарантія якості',
    description: 'Довічна гарантія на імплантацію',
    icon: 'shield-check'
  }
];

export const beforeAfter = [
  {
    id: 1,
    before: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600',
    after: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600',
    service: 'Вініри',
    description: 'Керамічні вініри - повна трансформація посмішки'
  },
  {
    id: 2,
    before: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600',
    after: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=600',
    service: 'Імплантація',
    description: 'Відновлення зубів імплантами Nobel Biocare'
  },
  {
    id: 3,
    before: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600',
    after: 'https://images.unsplash.com/photo-1606811971618-4486d9d0c1a5?w=600',
    service: 'Елайнери',
    description: 'Вирівнювання зубів без брекетів за 8 місяців'
  }
];

export const testimonials = [
  {
    id: 1,
    name: 'Олена Ковальчук',
    rating: 5,
    text: 'Неймовірний результат! Завжди соромилась своєї посмішки, а тепер усміхаюсь на всіх фото. Дякую команді Free Smile!',
    service: 'Вініри',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    date: '2024-12-15'
  },
  {
    id: 2,
    name: 'Андрій Мельник',
    rating: 5,
    text: 'Imплантація пройшла без болю та дискомфорту. Професійний підхід на кожному етапі. Рекомендую!',
    service: 'Імплантація',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    date: '2024-11-28'
  },
  {
    id: 3,
    name: 'Марія Іванова',
    rating: 5,
    text: 'Вирівняла зубки елайнерами - ніхто навіть не помічав, що я їх ношу. Результат перевершив очікування!',
    service: 'Елайнери',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
    date: '2024-10-10'
  }
];

export const team = [
  {
    id: 1,
    name: 'Др. Олександр Петренко',
    position: 'Головний лікар, імплантолог',
    experience: '15 років',
    education: 'Національний медичний університет ім. Богомольця',
    specialization: 'Імплантологія, хірургічна стоматологія',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400',
    description: 'Сертифікований спеціаліст з імплантації Nobel Biocare, Straumann'
  },
  {
    id: 2,
    name: 'Др. Катерина Сидоренко',
    position: 'Стоматолог-ортопед',
    experience: '12 років',
    education: 'Харківський національний медичний університет',
    specialization: 'Естетична стоматологія, вініри',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400',
    description: 'Експерт з керамічних реставрацій та голлівудської посмішки'
  },
  {
    id: 3,
    name: 'Др. Ігор Коваленко',
    position: 'Ортодонт',
    experience: '10 років',
    education: 'Львівський національний медичний університет',
    specialization: 'Ортодонтія, елайнери, брекет-системи',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400',
    description: 'Сертифікований лікар Invisalign Diamond Provider'
  }
];

export const prices = [
  {
    category: 'Вініри',
    items: [
      { name: 'Консультація та 3D-моделювання', price: '1 500 грн' },
      { name: 'Керамічний вінір E-max', price: '15 000 грн' },
      { name: 'Ультратонкий вінір Lumineers', price: '18 000 грн' },
      { name: 'Композитний вінір', price: '8 000 грн' }
    ]
  },
  {
    category: 'Імплантація',
    items: [
      { name: 'Консультація імплантолога з 3D-КТ', price: '800 грн' },
      { name: 'Імплант Nobel Biocare (Швейцарія)', price: '35 000 грн' },
      { name: 'Імплант Straumann (Швейцарія)', price: '38 000 грн' },
      { name: 'Імплант Osstem (Корея)', price: '25 000 грн' },
      { name: 'Коронка на імплант (циркон)', price: '15 000 грн' }
    ]
  },
  {
    category: 'Елайнери',
    items: [
      { name: 'Консультація ортодонта', price: '500 грн' },
      { name: 'Елайнери (повний курс)', price: 'від 65 000 грн' },
      { name: 'Ретейнери після лікування', price: '8 000 грн' }
    ]
  },
  {
    category: 'Хірургія',
    items: [
      { name: 'Видалення зуба мудрості', price: 'від 3 000 грн' },
      { name: 'Синус-ліфтинг', price: 'від 18 000 грн' },
      { name: 'Кісткова пластика', price: 'від 15 000 грн' }
    ]
  }
];

export const blogPosts = [
  {
    id: 1,
    title: 'Як вибрати між вінірами та коронками?',
    excerpt: 'Розбираємо переваги та недоліки кожного методу реставрації зубів...',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600',
    date: '2024-12-01',
    category: 'Естетична стоматологія',
    readTime: '5 хв'
  },
  {
    id: 2,
    title: '5 міфів про імплантацію зубів',
    excerpt: 'Розвінчуємо найпопулярніші страхи та непорозуміння про імплантацію...',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600',
    date: '2024-11-25',
    category: 'Імплантація',
    readTime: '7 хв'
  },
  {
    id: 3,
    title: 'Елайнери vs Брекети: що обрати?',
    excerpt: 'Порівняння двох методів вирівнювання зубів для вашого комфорту...',
    image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=600',
    date: '2024-11-18',
    category: 'Ортодонтія',
    readTime: '6 хв'
  }
];

export const quizQuestions = [
  {
    id: 1,
    question: 'Що вас найбільше турбує?',
    options: [
      { value: 'color', label: 'Колір зубів', points: { veneers: 3, whitening: 2 } },
      { value: 'missing', label: 'Відсутні зуби', points: { implants: 3, prosthetics: 2 } },
      { value: 'alignment', label: 'Нерівні зуби', points: { aligners: 3, braces: 2 } },
      { value: 'pain', label: 'Біль або дискомфорт', points: { therapy: 3, surgery: 2 } }
    ]
  },
  {
    id: 2,
    question: 'Який результат ви хочете отримати?',
    options: [
      { value: 'hollywood', label: 'Голлівудська посмішка', points: { veneers: 3 } },
      { value: 'restore', label: 'Відновити втрачені зуби', points: { implants: 3 } },
      { value: 'straighten', label: 'Вирівняти зубний ряд', points: { aligners: 3 } },
      { value: 'health', label: 'Здорові зуби без болю', points: { therapy: 2 } }
    ]
  },
  {
    id: 3,
    question: 'Як швидко ви хочете побачити результат?',
    options: [
      { value: 'fast', label: 'Якомога швидше (1-2 візити)', points: { veneers: 2 } },
      { value: 'medium', label: 'Готовий(-а) почекати (2-6 місяців)', points: { implants: 2 } },
      { value: 'long', label: 'Можу почекати (6-18 місяців)', points: { aligners: 2 } }
    ]
  }
];

export const faqData = [
  {
    question: 'Чи боляче ставити імплант?',
    answer: 'Імплантація проводиться під місцевою анестезією, тому під час процедури ви не відчуєте болю. Після операції можливий невеликий дискомфорт, який легко знімається звичайними знеболюючими.'
  },
  {
    question: 'Скільки служать вініри?',
    answer: 'При правильному догляді керамічні вініри E-max та Lumineers служать 15-20 років і більше. Важливо дотримуватись рекомендацій лікаря та регулярно проходити профілактичні огляди.'
  },
  {
    question: 'Чи можна їсти з елайнерами?',
    answer: 'Елайнери потрібно знімати перед їжею. Це одна з їх переваг - ви можете їсти все, що завгодно, на відміну від брекетів. Після їжі потрібно почистити зуби та знову одягнути елайнери.'
  },
  {
    question: 'Чи надаєте ви розстрочку?',
    answer: 'Так, ми працюємо з банками-партнерами та надаємо розстрочку на всі види лікування. Також можлива оплата частинами без переплат.'
  }
];