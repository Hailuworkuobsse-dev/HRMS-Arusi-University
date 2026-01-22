import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { logout as logoutAction } from '../store/slices/auth.slice';

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const auth = useSelector((state: RootState) => state.auth);

  const isAdmin = auth.user?.roles.includes('admin') || false;
  const isHR = auth.user?.roles.includes('hr_manager') || false;
  const isManager = auth.user?.roles.includes('manager') || false;
  const isEmployee = auth.user?.roles.includes('employee') || false;

  const hasPermission = (permission: string) => {
    if (isAdmin) return true;
    return auth.user?.permissions.includes(permission) || false;
  };

  const logout = () => {
    dispatch(logoutAction());
    // Clear any additional storage
    localStorage.clear();
    sessionStorage.clear();
    // Redirect to login
    window.location.href = '/login';
  };

  return {
    ...auth,
    isAdmin,
    isHR,
    isManager,
    isEmployee,
    hasPermission,
    logout,
  };
};
