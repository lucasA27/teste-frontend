import { setCookie, deleteCookie } from 'cookies-next';
import axios from 'axios';

export const authService = {
  login: async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await axios.post('/auth/login', { email, password });

      const token = response.data.token || response.data.access_token;
      if (token) {
        setCookie('auth_token', token, { maxAge: 60 * 60 * 24 });
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login failed', error);
      return false;
    }
  },

  logout: () => {
    deleteCookie('auth_token');
    window.location.href = '/login';
  },

  isAuthenticated: () => {
    return document.cookie.includes('auth_token');
  },
};
