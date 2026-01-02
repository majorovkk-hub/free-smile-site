#!/usr/bin/env python3
"""
Backend API Tests for Free Smile Dental Clinic
Tests all endpoints with realistic dental clinic data
"""

import requests
import json
import sys
from datetime import datetime
import uuid

# Backend URL from frontend/.env
BACKEND_URL = "https://premium-dental-15.preview.emergentagent.com/api"
ADMIN_PASSWORD = "freesmile2024admin"

class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    END = '\033[0m'
    BOLD = '\033[1m'

def print_success(message):
    print(f"{Colors.GREEN}✅ {message}{Colors.END}")

def print_error(message):
    print(f"{Colors.RED}❌ {message}{Colors.END}")

def print_warning(message):
    print(f"{Colors.YELLOW}⚠️  {message}{Colors.END}")

def print_info(message):
    print(f"{Colors.BLUE}ℹ️  {message}{Colors.END}")

def print_header(message):
    print(f"\n{Colors.BOLD}{Colors.BLUE}{'='*60}")
    print(f"  {message}")
    print(f"{'='*60}{Colors.END}\n")

class DentalClinicAPITester:
    def __init__(self):
        self.base_url = BACKEND_URL
        self.admin_password = ADMIN_PASSWORD
        self.test_results = {
            'passed': 0,
            'failed': 0,
            'errors': []
        }
        
    def log_result(self, test_name, success, message="", response_data=None):
        if success:
            self.test_results['passed'] += 1
            print_success(f"{test_name}: {message}")
        else:
            self.test_results['failed'] += 1
            error_msg = f"{test_name}: {message}"
            self.test_results['errors'].append(error_msg)
            print_error(error_msg)
            if response_data:
                print(f"Response: {response_data}")

    def test_api_health(self):
        """Test if API is accessible"""
        print_header("Testing API Health")
        try:
            response = requests.get(f"{self.base_url}/", timeout=10)
            if response.status_code == 200:
                data = response.json()
                self.log_result("API Health Check", True, f"API is running - {data.get('message', 'OK')}")
                return True
            else:
                self.log_result("API Health Check", False, f"API returned status {response.status_code}")
                return False
        except Exception as e:
            self.log_result("API Health Check", False, f"Failed to connect to API: {str(e)}")
            return False

    def test_create_appointments(self):
        """Test POST /api/appointments endpoint"""
        print_header("Testing Appointment Creation")
        
        # Test data with realistic dental clinic appointments
        test_appointments = [
            {
                "name": "Олена Петренко",
                "phone": "+380671234567",
                "email": "olena.petrenko@gmail.com",
                "service": "Чистка зубів",
                "date": "2024-01-15",
                "time": "10:00",
                "message": "Потрібна професійна чистка зубів"
            },
            {
                "name": "Андрій Коваленко",
                "phone": "+380509876543",
                "email": "andrii.kovalenko@ukr.net",
                "service": "Лікування карієсу",
                "date": "2024-01-16",
                "time": "14:30",
                "message": "Болить зуб, потрібне термінове лікування"
            },
            {
                "name": "Марія Іваненко",
                "phone": "+380631112233",
                "service": "Відбілювання зубів",
                "date": "2024-01-17",
                "time": "11:00"
            }
        ]
        
        created_appointments = []
        
        for i, appointment_data in enumerate(test_appointments, 1):
            try:
                response = requests.post(
                    f"{self.base_url}/appointments",
                    json=appointment_data,
                    headers={"Content-Type": "application/json"},
                    timeout=10
                )
                
                if response.status_code == 200:
                    data = response.json()
                    created_appointments.append(data)
                    self.log_result(
                        f"Create Appointment {i}",
                        True,
                        f"Created appointment for {appointment_data['name']}"
                    )
                    
                    # Verify response structure
                    required_fields = ['id', 'name', 'phone', 'status', 'created_at']
                    missing_fields = [field for field in required_fields if field not in data]
                    if missing_fields:
                        self.log_result(
                            f"Appointment {i} Response Structure",
                            False,
                            f"Missing fields: {missing_fields}"
                        )
                    else:
                        self.log_result(
                            f"Appointment {i} Response Structure",
                            True,
                            "All required fields present"
                        )
                else:
                    self.log_result(
                        f"Create Appointment {i}",
                        False,
                        f"HTTP {response.status_code}: {response.text}"
                    )
                    
            except Exception as e:
                self.log_result(f"Create Appointment {i}", False, f"Exception: {str(e)}")
        
        return created_appointments

    def test_get_appointments(self):
        """Test GET /api/appointments with admin password"""
        print_header("Testing Get Appointments (Admin)")
        
        try:
            # Test with correct password
            response = requests.get(
                f"{self.base_url}/appointments",
                params={"password": self.admin_password},
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                self.log_result(
                    "Get Appointments (Valid Password)",
                    True,
                    f"Retrieved {len(data)} appointments"
                )
                
                # Verify response is a list
                if isinstance(data, list):
                    self.log_result("Appointments Response Format", True, "Response is a list")
                    
                    # Check structure of first appointment if any exist
                    if data:
                        first_appointment = data[0]
                        required_fields = ['id', 'name', 'phone', 'status', 'created_at']
                        missing_fields = [field for field in required_fields if field not in first_appointment]
                        if missing_fields:
                            self.log_result(
                                "Appointment Structure",
                                False,
                                f"Missing fields: {missing_fields}"
                            )
                        else:
                            self.log_result("Appointment Structure", True, "All required fields present")
                else:
                    self.log_result("Appointments Response Format", False, "Response is not a list")
                    
            else:
                self.log_result(
                    "Get Appointments (Valid Password)",
                    False,
                    f"HTTP {response.status_code}: {response.text}"
                )
                
        except Exception as e:
            self.log_result("Get Appointments (Valid Password)", False, f"Exception: {str(e)}")
        
        # Test with invalid password
        try:
            response = requests.get(
                f"{self.base_url}/appointments",
                params={"password": "wrongpassword"},
                timeout=10
            )
            
            if response.status_code == 401:
                self.log_result(
                    "Get Appointments (Invalid Password)",
                    True,
                    "Correctly rejected invalid password"
                )
            else:
                self.log_result(
                    "Get Appointments (Invalid Password)",
                    False,
                    f"Expected 401, got {response.status_code}"
                )
                
        except Exception as e:
            self.log_result("Get Appointments (Invalid Password)", False, f"Exception: {str(e)}")

    def test_create_quiz_results(self):
        """Test POST /api/quiz-results endpoint"""
        print_header("Testing Quiz Results Creation")
        
        # Test data with realistic dental quiz results
        test_quiz_results = [
            {
                "name": "Ірина Сидоренко",
                "phone": "+380442223344",
                "email": "iryna.sydorenko@gmail.com",
                "answers": [
                    {"question": "Як часто ви чистите зуби?", "answer": "Двічі на день"},
                    {"question": "Чи є у вас проблеми з яснами?", "answer": "Іноді кровоточать"},
                    {"question": "Коли ви востаннє були у стоматолога?", "answer": "Більше року тому"}
                ],
                "recommended_service": "Професійна гігієна та лікування ясен"
            },
            {
                "name": "Василь Мельник",
                "phone": "+380505556677",
                "answers": [
                    {"question": "Чи болять у вас зуби?", "answer": "Так, часто"},
                    {"question": "Чи є пломби?", "answer": "Так, декілька старих"},
                    {"question": "Чи хочете відбілити зуби?", "answer": "Так, дуже"}
                ],
                "recommended_service": "Комплексне лікування та відбілювання"
            }
        ]
        
        created_quiz_results = []
        
        for i, quiz_data in enumerate(test_quiz_results, 1):
            try:
                response = requests.post(
                    f"{self.base_url}/quiz-results",
                    json=quiz_data,
                    headers={"Content-Type": "application/json"},
                    timeout=10
                )
                
                if response.status_code == 200:
                    data = response.json()
                    created_quiz_results.append(data)
                    self.log_result(
                        f"Create Quiz Result {i}",
                        True,
                        f"Created quiz result for {quiz_data['name']}"
                    )
                    
                    # Verify response structure
                    required_fields = ['id', 'name', 'phone', 'answers', 'created_at']
                    missing_fields = [field for field in required_fields if field not in data]
                    if missing_fields:
                        self.log_result(
                            f"Quiz Result {i} Response Structure",
                            False,
                            f"Missing fields: {missing_fields}"
                        )
                    else:
                        self.log_result(
                            f"Quiz Result {i} Response Structure",
                            True,
                            "All required fields present"
                        )
                else:
                    self.log_result(
                        f"Create Quiz Result {i}",
                        False,
                        f"HTTP {response.status_code}: {response.text}"
                    )
                    
            except Exception as e:
                self.log_result(f"Create Quiz Result {i}", False, f"Exception: {str(e)}")
        
        return created_quiz_results

    def test_create_calculator_leads(self):
        """Test POST /api/calculator-leads endpoint"""
        print_header("Testing Calculator Leads Creation")
        
        # Test data with realistic dental calculator leads
        test_calculator_leads = [
            {
                "name": "Оксана Бондаренко",
                "phone": "+380677778899",
                "email": "oksana.bondarenko@outlook.com",
                "service": "Імплантація зубів",
                "quantity": 2,
                "type": "Преміум імплант",
                "calculated_price": 45000.0
            },
            {
                "name": "Дмитро Шевченко",
                "phone": "+380939998877",
                "service": "Протезування",
                "quantity": 1,
                "type": "Металокерамічна коронка",
                "calculated_price": 8500.0
            }
        ]
        
        created_calculator_leads = []
        
        for i, lead_data in enumerate(test_calculator_leads, 1):
            try:
                response = requests.post(
                    f"{self.base_url}/calculator-leads",
                    json=lead_data,
                    headers={"Content-Type": "application/json"},
                    timeout=10
                )
                
                if response.status_code == 200:
                    data = response.json()
                    created_calculator_leads.append(data)
                    self.log_result(
                        f"Create Calculator Lead {i}",
                        True,
                        f"Created calculator lead for {lead_data['name']} - {lead_data['service']}"
                    )
                    
                    # Verify response structure
                    required_fields = ['id', 'name', 'phone', 'service', 'quantity', 'type', 'calculated_price', 'created_at']
                    missing_fields = [field for field in required_fields if field not in data]
                    if missing_fields:
                        self.log_result(
                            f"Calculator Lead {i} Response Structure",
                            False,
                            f"Missing fields: {missing_fields}"
                        )
                    else:
                        self.log_result(
                            f"Calculator Lead {i} Response Structure",
                            True,
                            "All required fields present"
                        )
                else:
                    self.log_result(
                        f"Create Calculator Lead {i}",
                        False,
                        f"HTTP {response.status_code}: {response.text}"
                    )
                    
            except Exception as e:
                self.log_result(f"Create Calculator Lead {i}", False, f"Exception: {str(e)}")
        
        return created_calculator_leads

    def test_admin_stats(self):
        """Test GET /api/admin/stats endpoint"""
        print_header("Testing Admin Statistics")
        
        try:
            # Test with correct password
            response = requests.get(
                f"{self.base_url}/admin/stats",
                params={"password": self.admin_password},
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                self.log_result(
                    "Get Admin Stats (Valid Password)",
                    True,
                    f"Retrieved statistics successfully"
                )
                
                # Verify response structure
                required_fields = ['appointments', 'quiz_results', 'calculator_leads', 'contact_forms', 'total']
                missing_fields = [field for field in required_fields if field not in data]
                if missing_fields:
                    self.log_result(
                        "Admin Stats Response Structure",
                        False,
                        f"Missing fields: {missing_fields}"
                    )
                else:
                    self.log_result("Admin Stats Response Structure", True, "All required fields present")
                    print_info(f"Stats: Appointments: {data.get('appointments', 0)}, Quiz Results: {data.get('quiz_results', 0)}, Calculator Leads: {data.get('calculator_leads', 0)}, Contact Forms: {data.get('contact_forms', 0)}, Total: {data.get('total', 0)}")
                    
            else:
                self.log_result(
                    "Get Admin Stats (Valid Password)",
                    False,
                    f"HTTP {response.status_code}: {response.text}"
                )
                
        except Exception as e:
            self.log_result("Get Admin Stats (Valid Password)", False, f"Exception: {str(e)}")
        
        # Test with invalid password
        try:
            response = requests.get(
                f"{self.base_url}/admin/stats",
                params={"password": "wrongpassword"},
                timeout=10
            )
            
            if response.status_code == 401:
                self.log_result(
                    "Get Admin Stats (Invalid Password)",
                    True,
                    "Correctly rejected invalid password"
                )
            else:
                self.log_result(
                    "Get Admin Stats (Invalid Password)",
                    False,
                    f"Expected 401, got {response.status_code}"
                )
                
        except Exception as e:
            self.log_result("Get Admin Stats (Invalid Password)", False, f"Exception: {str(e)}")

    def run_all_tests(self):
        """Run all API tests"""
        print_header("Free Smile Dental Clinic API Testing")
        print_info(f"Testing backend at: {self.base_url}")
        print_info(f"Admin password: {self.admin_password}")
        
        # Test API health first
        if not self.test_api_health():
            print_error("API is not accessible. Stopping tests.")
            return self.test_results
        
        # Run all endpoint tests
        self.test_create_appointments()
        self.test_get_appointments()
        self.test_create_quiz_results()
        self.test_create_calculator_leads()
        self.test_admin_stats()
        
        # Print final results
        self.print_final_results()
        return self.test_results

    def print_final_results(self):
        """Print final test results summary"""
        print_header("Test Results Summary")
        
        total_tests = self.test_results['passed'] + self.test_results['failed']
        
        if self.test_results['failed'] == 0:
            print_success(f"All {total_tests} tests passed! 🎉")
        else:
            print_error(f"{self.test_results['failed']} out of {total_tests} tests failed")
            print_warning("Failed tests:")
            for error in self.test_results['errors']:
                print(f"  - {error}")
        
        print_info(f"Passed: {self.test_results['passed']}")
        print_info(f"Failed: {self.test_results['failed']}")
        print_info(f"Total: {total_tests}")

if __name__ == "__main__":
    tester = DentalClinicAPITester()
    results = tester.run_all_tests()
    
    # Exit with error code if tests failed
    if results['failed'] > 0:
        sys.exit(1)
    else:
        sys.exit(0)