import { createContext, useContext, useState } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [error, setError] = useState('');

  const login = async (credenciales) => {
    try {
      const response = await axios.post(
        'http://localhost:8080/api/auth/login',
        credenciales
      );
      setUsuario(response.data);
      setError('');
      return true;
    } catch (err) {
      setError('Usuario o contraseña incorrectos');
      return false;
    }
  };

  const logout = () => {
    setUsuario(null);
  };

  return (
    <AuthContext.Provider value={{ usuario, error, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}