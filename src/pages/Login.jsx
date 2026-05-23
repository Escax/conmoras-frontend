import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [credenciales, setCredenciales] = useState({ usuario: '', password: '' });
  const { login, error } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredenciales({ ...credenciales, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validar vacíos
    if (!credenciales.usuario || !credenciales.password) {
      alert('Por favor completa todos los campos');
      return;
    }

    const exitoso = await login(credenciales);
    if (exitoso) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <img src="/mora.png" alt="ConMoras" style={{ height: '60px', marginBottom: '0.5rem' }} />
          <h1>ConMoras SAS</h1>
          <p>Sistema de gestión de inventario</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Usuario</label>
            <input
              type="text"
              name="usuario"
              value={credenciales.usuario}
              onChange={handleChange}
              placeholder="Ingresa tu usuario"
            />
          </div>

          <div className="form-group">
            <label>Contraseña</label>
            <input
              type="password"
              name="password"
              value={credenciales.password}
              onChange={handleChange}
              placeholder="Ingresa tu contraseña"
            />
          </div>

          {error && <div className="error-msg">{error}</div>}

          <button type="submit" className="btn-primary">
            Iniciar sesión
          </button>
        </form>
      </div>
    </div>
  );
}