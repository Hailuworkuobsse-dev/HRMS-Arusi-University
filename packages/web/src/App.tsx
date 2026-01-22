import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { HrmsThemeProvider, ToastProvider, Loading } from '@hrms/ui';
import { queryClient } from './lib/api/queryClient';
import { store, persistor } from './store';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Lazy load pages for code splitting
const LoginPage = React.lazy(() => import('./pages/auth/LoginPage'));
const DashboardPage = React.lazy(() => import('./pages/dashboard/DashboardPage'));
const AdminDashboard = React.lazy(() => import('./pages/admin/AdminDashboard'));
const HRDashboard = React.lazy(() => import('./pages/hr/HRDashboard'));
const EmployeeDashboard = React.lazy(() => import('./pages/employee/EmployeeDashboard'));
const ManagerDashboard = React.lazy(() => import('./pages/manager/ManagerDashboard'));

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={<Loading fullScreen />} persistor={persistor}>
        <QueryClientProvider client={queryClient}>
          <HrmsThemeProvider>
            <ToastProvider>
              <Router>
                <Suspense fallback={<Loading fullScreen />}>
                  <Routes>
                    {/* Public routes */}
                    <Route path="/login" element={<LoginPage />} />

                    {/* Protected routes */}
                    <Route path="/dashboard" element={
                      <ProtectedRoute>
                        <DashboardPage />
                      </ProtectedRoute>
                    } />

                    <Route path="/admin/*" element={
                      <ProtectedRoute requiredRoles={['admin']}>
                        <AdminDashboard />
                      </ProtectedRoute>
                    } />

                    <Route path="/hr/*" element={
                      <ProtectedRoute requiredRoles={['hr_manager']}>
                        <HRDashboard />
                      </ProtectedRoute>
                    } />

                    <Route path="/employee/*" element={
                      <ProtectedRoute requiredRoles={['employee']}>
                        <EmployeeDashboard />
                      </ProtectedRoute>
                    } />

                    <Route path="/manager/*" element={
                      <ProtectedRoute requiredRoles={['manager']}>
                        <ManagerDashboard />
                      </ProtectedRoute>
                    } />

                    {/* Redirects */}
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                  </Routes>
                </Suspense>
              </Router>
            </ToastProvider>
          </HrmsThemeProvider>
        </QueryClientProvider>
      </PersistGate>
    </Provider>
  );
};

export default App;
