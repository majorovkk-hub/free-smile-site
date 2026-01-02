# Free Smile Dental Clinic Website

Повноцінний Full-Stack сайт стоматологічної клініки з admin панеллю.

## 🚀 Stack

- **Frontend:** React 19 + React Router + Tailwind CSS + Shadcn UI
- **Backend:** FastAPI (Python) + MongoDB
- **Design:** Luxury Minimalist (Pink/Black/White palette)

## 📋 Features

### Frontend Pages
- **Головна** - Hero, Послуги, Переваги, До/Після, Відгуки, Квіз, Блог
- **Про клініку** - Філософія, Команда, Технології, Волонтерство
- **Послуги** - 5 послуг з детальними сторінками та калькуляторами
- **Галерея** - До/Після з інтерактивним слайдером
- **Ціни** - Прайс-лист + калькулятор
- **Блог** - Статті
- **Контакти** - Форма запису + Google Maps
- **Admin Panel** - Dashboard з усіма лідами

### Backend API
- POST `/api/appointments` - Записи на прийом
- POST `/api/quiz-results` - Результати квізу
- POST `/api/calculator-leads` - Ліди з калькуляторів
- POST `/api/contact-forms` - Контактні форми
- GET `/api/admin/stats` - Статистика

### Admin Panel
- URL: `http://localhost:3000/admin`
- Password: `freesmile2024admin`
- Tabs: Записи, Квіз, Калькулятор, Контакти

## 🛠 Installation

### Prerequisites
- Node.js 18+ & Yarn
- Python 3.9+
- MongoDB

### 1. Frontend Setup

```bash
cd frontend
yarn install
```

Create `frontend/.env`:
```
REACT_APP_BACKEND_URL=http://localhost:8001
```

Start frontend:
```bash
yarn start
```

Frontend runs on `http://localhost:3000`

### 2. Backend Setup

```bash
cd backend
pip install -r requirements.txt
```

Create `backend/.env`:
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=freesmile
ADMIN_PASSWORD=freesmile2024admin
```

Start backend:
```bash
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

Backend runs on `http://localhost:8001`

### 3. MongoDB Setup

Make sure MongoDB is running:
```bash
# macOS (Homebrew)
brew services start mongodb-community

# Linux (systemd)
sudo systemctl start mongodb

# Docker
docker run -d -p 27017:27017 mongo:latest
```

## 📱 Access Points

- **Website:** http://localhost:3000
- **Admin Panel:** http://localhost:3000/admin
- **API Docs:** http://localhost:8001/docs
- **API:** http://localhost:8001/api

## 🔑 Admin Credentials

- **Password:** `freesmile2024admin`
- Change in production via `backend/.env` → `ADMIN_PASSWORD`

## 📖 API Documentation

See `/contracts.md` for full API documentation with examples.

## 🎨 Design System

- **Colors:** Pink (#D9B3B4), Black (#1E1E1D), White (#FFFFFF)
- **Fonts:** Unbounded (headings), Manrope (body)
- **Style:** Luxury Minimalist with sharp buttons (0px border-radius)

## 📂 Project Structure

```
/app
├── frontend/
│   ├── src/
│   │   ├── components/     # Shadcn UI components + custom
│   │   ├── pages/          # All pages (Home, About, etc.)
│   │   ├── mock.js         # Static content data
│   │   └── App.js          # Main routing
│   ├── public/
│   └── package.json
├── backend/
│   ├── server.py           # FastAPI app with all endpoints
│   ├── requirements.txt
│   └── .env
└── contracts.md            # API documentation
```

## 🧪 Testing

Backend tested with 22 test cases (all passed):
```bash
python backend_test.py
```

## 🚀 Production Deployment

### Environment Variables

**Frontend (.env):**
```
REACT_APP_BACKEND_URL=https://your-domain.com
```

**Backend (.env):**
```
MONGO_URL=mongodb://your-mongo-url:27017
DB_NAME=freesmile_prod
ADMIN_PASSWORD=your-secure-password
```

### Build Frontend
```bash
cd frontend
yarn build
```

Serve `frontend/build` with Nginx or similar.

### Deploy Backend
```bash
cd backend
gunicorn server:app --workers 4 --worker-class uvicorn.workers.UvicornWorker --bind 0.0.0.0:8001
```

Or use Docker, AWS, Heroku, etc.

## 📞 Support

For questions or issues, contact the development team.

## 📄 License

Proprietary - Free Smile Dental Clinic © 2024

---

**Built with ❤️ for Free Smile Dental Clinic**
