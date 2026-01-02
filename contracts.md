# Free Smile Backend API Contracts

## Overview
Backend API для Free Smile стоматологічної клініки. Використовує FastAPI + MongoDB.

## Base URL
- Development: `http://localhost:8001/api`
- Production: `{REACT_APP_BACKEND_URL}/api`

## Authentication
Admin endpoints захищені простою password authentication.

---

## API Endpoints

### 1. Appointments (Записи на прийом)

#### POST /api/appointments
Створення нового запису на прийом.

**Request Body:**
```json
{
  "name": "string (required)",
  "phone": "string (required)",
  "email": "string (optional)",
  "service": "string (optional)",
  "date": "string (optional)",
  "time": "string (optional)",
  "message": "string (optional)"
}
```

**Response:**
```json
{
  "id": "string",
  "name": "string",
  "phone": "string",
  "email": "string",
  "service": "string",
  "date": "string",
  "time": "string",
  "message": "string",
  "status": "new",
  "created_at": "datetime"
}
```

#### GET /api/appointments
Отримання всіх записів (admin only).

**Query Params:**
- `password`: Admin password (required)

**Response:**
```json
[
  {
    "id": "string",
    "name": "string",
    "phone": "string",
    "email": "string",
    "service": "string",
    "date": "string",
    "time": "string",
    "message": "string",
    "status": "new",
    "created_at": "datetime"
  }
]
```

---

### 2. Quiz Results (Результати квізу)

#### POST /api/quiz-results
Збереження результатів квізу.

**Request Body:**
```json
{
  "name": "string (required)",
  "phone": "string (required)",
  "email": "string (optional)",
  "answers": "array (required)",
  "recommended_service": "string (optional)"
}
```

**Response:**
```json
{
  "id": "string",
  "name": "string",
  "phone": "string",
  "email": "string",
  "answers": [],
  "recommended_service": "string",
  "created_at": "datetime"
}
```

#### GET /api/quiz-results
Отримання всіх результатів квізу (admin only).

**Query Params:**
- `password`: Admin password (required)

---

### 3. Calculator Leads (Ліди з калькулятора)

#### POST /api/calculator-leads
Збереження ліда з калькулятора вартості.

**Request Body:**
```json
{
  "name": "string (required)",
  "phone": "string (required)",
  "email": "string (optional)",
  "service": "string (required)",
  "quantity": "number (required)",
  "type": "string (required)",
  "calculated_price": "number (required)"
}
```

**Response:**
```json
{
  "id": "string",
  "name": "string",
  "phone": "string",
  "email": "string",
  "service": "string",
  "quantity": 1,
  "type": "premium",
  "calculated_price": 15000,
  "created_at": "datetime"
}
```

#### GET /api/calculator-leads
Отримання всіх лідів з калькулятора (admin only).

---

### 4. Contact Forms (Контактні форми)

#### POST /api/contact-forms
Збереження загальної контактної форми.

**Request Body:**
```json
{
  "name": "string (required)",
  "phone": "string (optional)",
  "email": "string (optional)",
  "message": "string (required)",
  "form_type": "string (optional)"
}
```

**Response:**
```json
{
  "id": "string",
  "name": "string",
  "phone": "string",
  "email": "string",
  "message": "string",
  "form_type": "general",
  "created_at": "datetime"
}
```

#### GET /api/contact-forms
Отримання всіх контактних форм (admin only).

---

### 5. Admin Authentication

#### POST /api/admin/verify
Перевірка admin пароля.

**Request Body:**
```json
{
  "password": "string (required)"
}
```

**Response:**
```json
{
  "valid": true,
  "message": "Authentication successful"
}
```

---

## Database Collections

### appointments
```javascript
{
  _id: ObjectId,
  id: String,
  name: String,
  phone: String,
  email: String (optional),
  service: String (optional),
  date: String (optional),
  time: String (optional),
  message: String (optional),
  status: String (default: "new"),
  created_at: DateTime
}
```

### quiz_results
```javascript
{
  _id: ObjectId,
  id: String,
  name: String,
  phone: String,
  email: String (optional),
  answers: Array,
  recommended_service: String (optional),
  created_at: DateTime
}
```

### calculator_leads
```javascript
{
  _id: ObjectId,
  id: String,
  name: String,
  phone: String,
  email: String (optional),
  service: String,
  quantity: Number,
  type: String,
  calculated_price: Number,
  created_at: DateTime
}
```

### contact_forms
```javascript
{
  _id: ObjectId,
  id: String,
  name: String,
  phone: String (optional),
  email: String (optional),
  message: String,
  form_type: String (default: "general"),
  created_at: DateTime
}
```

---

## Admin Password
Default: `freesmile2024admin`
(Change in production via environment variable `ADMIN_PASSWORD`)

---

## Frontend Integration Points

### Mock Data to Remove
- `/app/frontend/src/mock.js` - Keep for static content (services, team, etc.)
- Remove mock submission handlers

### Forms to Integrate
1. **Homepage Hero** - `/` - Appointment submission
2. **Contact Page** - `/contacts` - Appointment submission
3. **Quiz Component** - `/` - Quiz results submission with lead capture
4. **Calculator (Prices)** - `/prices` - Calculator lead submission
5. **Calculator (Service Detail)** - `/services/:id` - Calculator lead submission

### API Client Setup
- Axios already installed
- Use `process.env.REACT_APP_BACKEND_URL` for base URL
- Error handling with user-friendly messages
- Success toast notifications

---

## Error Responses

All endpoints return errors in format:
```json
{
  "detail": "Error message"
}
```

Status codes:
- 200: Success
- 400: Bad Request (validation error)
- 401: Unauthorized (admin endpoints)
- 500: Server Error
