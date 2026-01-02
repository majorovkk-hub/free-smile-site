import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Lock, Users, Calculator, HelpCircle, MessageSquare, LogOut, RefreshCw } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Data states
  const [appointments, setAppointments] = useState([]);
  const [quizResults, setQuizResults] = useState([]);
  const [calculatorLeads, setCalculatorLeads] = useState([]);
  const [contactForms, setContactForms] = useState([]);
  const [stats, setStats] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await axios.post(`${API}/admin/verify`, { password });
      if (response.data.valid) {
        setIsAuthenticated(true);
        localStorage.setItem('adminPassword', password);
        loadAllData(password);
      }
    } catch (err) {
      setError('Невірний пароль');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('adminPassword');
    setPassword('');
  };

  const loadAllData = async (pwd) => {
    const savedPassword = pwd || localStorage.getItem('adminPassword');
    if (!savedPassword) return;

    try {
      const [appointmentsRes, quizRes, calculatorRes, contactRes, statsRes] = await Promise.all([
        axios.get(`${API}/appointments?password=${savedPassword}`),
        axios.get(`${API}/quiz-results?password=${savedPassword}`),
        axios.get(`${API}/calculator-leads?password=${savedPassword}`),
        axios.get(`${API}/contact-forms?password=${savedPassword}`),
        axios.get(`${API}/admin/stats?password=${savedPassword}`)
      ]);

      setAppointments(appointmentsRes.data);
      setQuizResults(quizRes.data);
      setCalculatorLeads(calculatorRes.data);
      setContactForms(contactRes.data);
      setStats(statsRes.data);
    } catch (err) {
      console.error('Error loading data:', err);
      if (err.response?.status === 401) {
        handleLogout();
      }
    }
  };

  useEffect(() => {
    const savedPassword = localStorage.getItem('adminPassword');
    if (savedPassword) {
      setPassword(savedPassword);
      setIsAuthenticated(true);
      loadAllData(savedPassword);
    }
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('uk-UA');
  };

  const formatPhoneNumber = (phone) => {
    return phone || 'Не вказано';
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[var(--bg-subtle)] flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <div className="bg-white p-8 shadow-lg">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 bg-[var(--interactive-base)] flex items-center justify-center">
                <Lock size={32} className="text-white" />
              </div>
            </div>
            <h1 className="heading-2 text-center mb-8">Free Smile Admin</h1>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="form-group">
                <label className="form-label">Пароль</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input"
                  placeholder="Введіть admin пароль"
                  required
                />
              </div>
              {error && (
                <p className="text-red-600 body-small">{error}</p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="btn-primary-filled w-full"
              >
                {loading ? 'Перевірка...' : 'Увійти'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg-subtle)]">
      {/* Header */}
      <div className="bg-white border-b border-[var(--border-light)]">
        <div className="container-custom py-4">
          <div className="flex justify-between items-center">
            <h1 className="heading-2">Free Smile Admin Dashboard</h1>
            <div className="flex gap-4">
              <button
                onClick={() => loadAllData()}
                className="btn-primary flex items-center gap-2"
              >
                <RefreshCw size={16} />
                Оновити
              </button>
              <button
                onClick={handleLogout}
                className="btn-primary flex items-center gap-2"
              >
                <LogOut size={16} />
                Вийти
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      {stats && (
        <div className="bg-white border-b border-[var(--border-light)]">
          <div className="container-custom py-8">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="bg-[var(--bg-subtle)] p-6 text-center">
                <Users size={32} className="text-[var(--interactive-base)] mx-auto mb-2" />
                <p className="text-3xl font-bold mb-1">{stats.appointments}</p>
                <p className="body-small text-[var(--text-secondary)]">Записи</p>
              </div>
              <div className="bg-[var(--bg-subtle)] p-6 text-center">
                <HelpCircle size={32} className="text-[var(--interactive-base)] mx-auto mb-2" />
                <p className="text-3xl font-bold mb-1">{stats.quiz_results}</p>
                <p className="body-small text-[var(--text-secondary)]">Результати квізу</p>
              </div>
              <div className="bg-[var(--bg-subtle)] p-6 text-center">
                <Calculator size={32} className="text-[var(--interactive-base)] mx-auto mb-2" />
                <p className="text-3xl font-bold mb-1">{stats.calculator_leads}</p>
                <p className="body-small text-[var(--text-secondary)]">Калькулятор</p>
              </div>
              <div className="bg-[var(--bg-subtle)] p-6 text-center">
                <MessageSquare size={32} className="text-[var(--interactive-base)] mx-auto mb-2" />
                <p className="text-3xl font-bold mb-1">{stats.contact_forms}</p>
                <p className="body-small text-[var(--text-secondary)]">Контакти</p>
              </div>
              <div className="bg-[var(--interactive-base)] text-white p-6 text-center">
                <p className="text-3xl font-bold mb-1">{stats.total}</p>
                <p className="body-small">Всього лідів</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Data Tables */}
      <div className="container-custom py-8">
        <Tabs defaultValue="appointments" className="w-full">
          <TabsList className="bg-white border border-[var(--border-light)] p-1 inline-flex gap-1">
            <TabsTrigger value="appointments" className="px-6 py-2 data-[state=active]:bg-[var(--interactive-base)] data-[state=active]:text-white">
              Записи ({appointments.length})
            </TabsTrigger>
            <TabsTrigger value="quiz" className="px-6 py-2 data-[state=active]:bg-[var(--interactive-base)] data-[state=active]:text-white">
              Квіз ({quizResults.length})
            </TabsTrigger>
            <TabsTrigger value="calculator" className="px-6 py-2 data-[state=active]:bg-[var(--interactive-base)] data-[state=active]:text-white">
              Калькулятор ({calculatorLeads.length})
            </TabsTrigger>
            <TabsTrigger value="contacts" className="px-6 py-2 data-[state=active]:bg-[var(--interactive-base)] data-[state=active]:text-white">
              Контакти ({contactForms.length})
            </TabsTrigger>
          </TabsList>

          {/* Appointments Table */}
          <TabsContent value="appointments" className="mt-6">
            <div className="bg-white border border-[var(--border-light)] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[var(--bg-secondary)] border-b border-[var(--border-light)]">
                    <tr>
                      <th className="px-4 py-3 text-left body-small font-medium">Дата створення</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Ім'я</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Телефон</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Email</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Послуга</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Дата/Час</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Повідомлення</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-light)]">
                    {appointments.map((apt) => (
                      <tr key={apt.id} className="hover:bg-[var(--bg-subtle)]">
                        <td className="px-4 py-3 body-small">{formatDate(apt.created_at)}</td>
                        <td className="px-4 py-3 body-regular font-medium">{apt.name}</td>
                        <td className="px-4 py-3 body-small text-[var(--interactive-base)]">{formatPhoneNumber(apt.phone)}</td>
                        <td className="px-4 py-3 body-small">{apt.email || '-'}</td>
                        <td className="px-4 py-3 body-small">{apt.service || '-'}</td>
                        <td className="px-4 py-3 body-small">{apt.date && apt.time ? `${apt.date} ${apt.time}` : '-'}</td>
                        <td className="px-4 py-3 body-small max-w-xs truncate">{apt.message || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {appointments.length === 0 && (
                  <div className="py-12 text-center text-[var(--text-secondary)]">
                    Поки що немає записів
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Quiz Results Table */}
          <TabsContent value="quiz" className="mt-6">
            <div className="bg-white border border-[var(--border-light)] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[var(--bg-secondary)] border-b border-[var(--border-light)]">
                    <tr>
                      <th className="px-4 py-3 text-left body-small font-medium">Дата</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Ім'я</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Телефон</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Email</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Рекомендація</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Відповіді</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-light)]">
                    {quizResults.map((quiz) => (
                      <tr key={quiz.id} className="hover:bg-[var(--bg-subtle)]">
                        <td className="px-4 py-3 body-small">{formatDate(quiz.created_at)}</td>
                        <td className="px-4 py-3 body-regular font-medium">{quiz.name}</td>
                        <td className="px-4 py-3 body-small text-[var(--interactive-base)]">{formatPhoneNumber(quiz.phone)}</td>
                        <td className="px-4 py-3 body-small">{quiz.email || '-'}</td>
                        <td className="px-4 py-3 body-small">{quiz.recommended_service || '-'}</td>
                        <td className="px-4 py-3 body-small">{quiz.answers.length} відповідей</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {quizResults.length === 0 && (
                  <div className="py-12 text-center text-[var(--text-secondary)]">
                    Поки що немає результатів квізу
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Calculator Leads Table */}
          <TabsContent value="calculator" className="mt-6">
            <div className="bg-white border border-[var(--border-light)] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[var(--bg-secondary)] border-b border-[var(--border-light)]">
                    <tr>
                      <th className="px-4 py-3 text-left body-small font-medium">Дата</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Ім'я</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Телефон</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Email</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Послуга</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Кількість</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Тип</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Вартість</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-light)]">
                    {calculatorLeads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-[var(--bg-subtle)]">
                        <td className="px-4 py-3 body-small">{formatDate(lead.created_at)}</td>
                        <td className="px-4 py-3 body-regular font-medium">{lead.name}</td>
                        <td className="px-4 py-3 body-small text-[var(--interactive-base)]">{formatPhoneNumber(lead.phone)}</td>
                        <td className="px-4 py-3 body-small">{lead.email || '-'}</td>
                        <td className="px-4 py-3 body-small">{lead.service}</td>
                        <td className="px-4 py-3 body-small">{lead.quantity}</td>
                        <td className="px-4 py-3 body-small">{lead.type}</td>
                        <td className="px-4 py-3 body-regular font-medium text-[var(--interactive-base)]">{lead.calculated_price.toLocaleString()} грн</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {calculatorLeads.length === 0 && (
                  <div className="py-12 text-center text-[var(--text-secondary)]">
                    Поки що немає лідів з калькулятора
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Contact Forms Table */}
          <TabsContent value="contacts" className="mt-6">
            <div className="bg-white border border-[var(--border-light)] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[var(--bg-secondary)] border-b border-[var(--border-light)]">
                    <tr>
                      <th className="px-4 py-3 text-left body-small font-medium">Дата</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Ім'я</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Телефон</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Email</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Тип форми</th>
                      <th className="px-4 py-3 text-left body-small font-medium">Повідомлення</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-light)]">
                    {contactForms.map((form) => (
                      <tr key={form.id} className="hover:bg-[var(--bg-subtle)]">
                        <td className="px-4 py-3 body-small">{formatDate(form.created_at)}</td>
                        <td className="px-4 py-3 body-regular font-medium">{form.name}</td>
                        <td className="px-4 py-3 body-small text-[var(--interactive-base)]">{formatPhoneNumber(form.phone)}</td>
                        <td className="px-4 py-3 body-small">{form.email || '-'}</td>
                        <td className="px-4 py-3 body-small">{form.form_type}</td>
                        <td className="px-4 py-3 body-small max-w-md">{form.message}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {contactForms.length === 0 && (
                  <div className="py-12 text-center text-[var(--text-secondary)]">
                    Поки що немає контактних форм
                  </div>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;