from fastapi import FastAPI, APIRouter, HTTPException, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Admin password (change in production)
ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'freesmile2024admin')

# Create the main app without a prefix
app = FastAPI(title="Free Smile API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ==================== MODELS ====================

# Appointment Models
class AppointmentCreate(BaseModel):
    name: str
    phone: str
    email: Optional[str] = None
    service: Optional[str] = None
    date: Optional[str] = None
    time: Optional[str] = None
    message: Optional[str] = None

class Appointment(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    service: Optional[str] = None
    date: Optional[str] = None
    time: Optional[str] = None
    message: Optional[str] = None
    status: str = "new"
    created_at: datetime = Field(default_factory=datetime.utcnow)


# Quiz Result Models
class QuizResultCreate(BaseModel):
    name: str
    phone: str
    email: Optional[str] = None
    answers: List[dict]
    recommended_service: Optional[str] = None

class QuizResult(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    answers: List[dict]
    recommended_service: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)


# Calculator Lead Models
class CalculatorLeadCreate(BaseModel):
    name: str
    phone: str
    email: Optional[str] = None
    service: str
    quantity: int
    type: str
    calculated_price: float

class CalculatorLead(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    service: str
    quantity: int
    type: str
    calculated_price: float
    created_at: datetime = Field(default_factory=datetime.utcnow)


# Contact Form Models
class ContactFormCreate(BaseModel):
    name: str
    phone: Optional[str] = None
    email: Optional[str] = None
    message: str
    form_type: Optional[str] = "general"

class ContactForm(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: Optional[str] = None
    email: Optional[str] = None
    message: str
    form_type: str = "general"
    created_at: datetime = Field(default_factory=datetime.utcnow)


# Admin Models
class AdminLogin(BaseModel):
    password: str


# ==================== HELPER FUNCTIONS ====================

def verify_admin_password(password: str) -> bool:
    return password == ADMIN_PASSWORD


# ==================== ROUTES ====================

@api_router.get("/")
async def root():
    return {"message": "Free Smile API", "version": "1.0"}


# ==================== APPOINTMENTS ====================

@api_router.post("/appointments", response_model=Appointment)
async def create_appointment(appointment: AppointmentCreate):
    """Створити новий запис на прийом"""
    try:
        appointment_obj = Appointment(**appointment.dict())
        await db.appointments.insert_one(appointment_obj.dict())
        logger.info(f"New appointment created: {appointment_obj.name} - {appointment_obj.phone}")
        return appointment_obj
    except Exception as e:
        logger.error(f"Error creating appointment: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to create appointment")


@api_router.get("/appointments", response_model=List[Appointment])
async def get_appointments(password: str = Query(...)):
    """Отримати всі записи (admin only)"""
    if not verify_admin_password(password):
        raise HTTPException(status_code=401, detail="Invalid admin password")
    
    try:
        appointments = await db.appointments.find().sort("created_at", -1).to_list(1000)
        return [Appointment(**apt) for apt in appointments]
    except Exception as e:
        logger.error(f"Error fetching appointments: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch appointments")


# ==================== QUIZ RESULTS ====================

@api_router.post("/quiz-results", response_model=QuizResult)
async def create_quiz_result(quiz_result: QuizResultCreate):
    """Зберегти результати квізу"""
    try:
        quiz_obj = QuizResult(**quiz_result.dict())
        await db.quiz_results.insert_one(quiz_obj.dict())
        logger.info(f"New quiz result: {quiz_obj.name} - {quiz_obj.phone}")
        return quiz_obj
    except Exception as e:
        logger.error(f"Error creating quiz result: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to save quiz result")


@api_router.get("/quiz-results", response_model=List[QuizResult])
async def get_quiz_results(password: str = Query(...)):
    """Отримати всі результати квізу (admin only)"""
    if not verify_admin_password(password):
        raise HTTPException(status_code=401, detail="Invalid admin password")
    
    try:
        results = await db.quiz_results.find().sort("created_at", -1).to_list(1000)
        return [QuizResult(**result) for result in results]
    except Exception as e:
        logger.error(f"Error fetching quiz results: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch quiz results")


# ==================== CALCULATOR LEADS ====================

@api_router.post("/calculator-leads", response_model=CalculatorLead)
async def create_calculator_lead(lead: CalculatorLeadCreate):
    """Зберегти лід з калькулятора"""
    try:
        lead_obj = CalculatorLead(**lead.dict())
        await db.calculator_leads.insert_one(lead_obj.dict())
        logger.info(f"New calculator lead: {lead_obj.name} - {lead_obj.service} - {lead_obj.calculated_price}")
        return lead_obj
    except Exception as e:
        logger.error(f"Error creating calculator lead: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to save calculator lead")


@api_router.get("/calculator-leads", response_model=List[CalculatorLead])
async def get_calculator_leads(password: str = Query(...)):
    """Отримати всі ліди з калькулятора (admin only)"""
    if not verify_admin_password(password):
        raise HTTPException(status_code=401, detail="Invalid admin password")
    
    try:
        leads = await db.calculator_leads.find().sort("created_at", -1).to_list(1000)
        return [CalculatorLead(**lead) for lead in leads]
    except Exception as e:
        logger.error(f"Error fetching calculator leads: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch calculator leads")


# ==================== CONTACT FORMS ====================

@api_router.post("/contact-forms", response_model=ContactForm)
async def create_contact_form(form: ContactFormCreate):
    """Зберегти контактну форму"""
    try:
        form_obj = ContactForm(**form.dict())
        await db.contact_forms.insert_one(form_obj.dict())
        logger.info(f"New contact form: {form_obj.name}")
        return form_obj
    except Exception as e:
        logger.error(f"Error creating contact form: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to save contact form")


@api_router.get("/contact-forms", response_model=List[ContactForm])
async def get_contact_forms(password: str = Query(...)):
    """Отримати всі контактні форми (admin only)"""
    if not verify_admin_password(password):
        raise HTTPException(status_code=401, detail="Invalid admin password")
    
    try:
        forms = await db.contact_forms.find().sort("created_at", -1).to_list(1000)
        return [ContactForm(**form) for form in forms]
    except Exception as e:
        logger.error(f"Error fetching contact forms: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch contact forms")


# ==================== ADMIN ====================

@api_router.post("/admin/verify")
async def verify_admin(credentials: AdminLogin):
    """Перевірити admin пароль"""
    if verify_admin_password(credentials.password):
        return {"valid": True, "message": "Authentication successful"}
    else:
        raise HTTPException(status_code=401, detail="Invalid password")


# ==================== STATS (для admin dashboard) ====================

@api_router.get("/admin/stats")
async def get_admin_stats(password: str = Query(...)):
    """Отримати статистику для admin dashboard"""
    if not verify_admin_password(password):
        raise HTTPException(status_code=401, detail="Invalid admin password")
    
    try:
        appointments_count = await db.appointments.count_documents({})
        quiz_results_count = await db.quiz_results.count_documents({})
        calculator_leads_count = await db.calculator_leads.count_documents({})
        contact_forms_count = await db.contact_forms.count_documents({})
        
        return {
            "appointments": appointments_count,
            "quiz_results": quiz_results_count,
            "calculator_leads": calculator_leads_count,
            "contact_forms": contact_forms_count,
            "total": appointments_count + quiz_results_count + calculator_leads_count + contact_forms_count
        }
    except Exception as e:
        logger.error(f"Error fetching stats: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch stats")


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()