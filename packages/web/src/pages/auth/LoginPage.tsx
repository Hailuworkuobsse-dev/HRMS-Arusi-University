import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthLayout, LoginForm, useToast } from '@hrms/ui';
import { apiClient } from '@/lib/api/client';
import { loginSuccess } from '@/store/slices/auth.slice';
import type { LoginFormData } from '@hrms/ui';

const LoginPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { showError } = useToast();

  const from = location.state?.from?.pathname || '/dashboard';

  const handleLogin = async (data: LoginFormData) => {
    try {
      const response = await apiClient.post('/auth/login', {
        email: data.email,
        password: data.password,
      });

      const { accessToken, user } = response.data.data;

      // Dispatch login success
      dispatch(loginSuccess({
        accessToken,
        refreshToken: response.data.data.refreshToken,
        user,
      }));

      // Redirect to intended page or dashboard
      navigate(from, { replace: true });
    } catch (error: any) {
      showError(error.response?.data?.message || 'Login failed. Please try again.');
      throw error;
    }
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to your HRMS account"
    >
      <LoginForm onSubmit={handleLogin} />

      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <p style={{ color: '#666', fontSize: '0.875rem' }}>
          Demo Credentials:<br />
          Admin: admin@hrms.com / Admin123!<br />
          HR: hr@hrms.com / HrManager123!<br />
          Employee: employee@hrms.com / Employee123!
        </p>
      </div>
    </AuthLayout>
  );
};

export default LoginPage;
