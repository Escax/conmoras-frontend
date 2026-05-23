import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
  <div className="navbar-brand">
  <img src="/mora.png" alt="ConMoras" style={{ height: '36px', marginRight: '0.5rem', verticalAlign: 'middle' }} />
  ConMoras SAS</div>      
  <div className="navbar-links">
        <Link to="/dashboard">Inicio</Link>
        <Link to="/inventario">Inventario</Link>
        <Link to="/pedidos">Pedidos</Link>
      </div>
      <div className="navbar-user">
        <span>👤 {usuario?.usuario}</span>
        <button onClick={handleLogout} className="btn-logout">
          Cerrar sesión
        </button>
      </div>
    </nav>
  );
}