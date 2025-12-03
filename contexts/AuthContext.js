import { createContext, useState } from 'react';
import api from '../utils/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // user = { id, username, token }

  const login = async (username, password) => {
    try {
      const res = await api.post('/auth/login', { username, password });

      // 解码 token 拿到 id
      const token = res.data.token;
      const payload = JSON.parse(atob(token.split('.')[1]));
      const id = payload.id;

      setUser({ id, username, token });
    } catch (err) {
      alert('Login failed');
    }
  };

  const register = async (username, password, phone) => {
    try {
      await api.post('/auth/register', { username, password, phone });
    } catch (err) {
      alert('Registration failed');
    }
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
