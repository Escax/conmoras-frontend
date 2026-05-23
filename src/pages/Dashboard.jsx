import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { usuario } = useAuth();

  return (
    <div>
      <Navbar />
      <div className="page-container">
        <div className="dashboard-welcome">
          <h2>Bienvenido, {usuario?.usuario} 👋</h2>
          <p>Panel de control — ConMoras SAS</p>
        </div>

        <div className="dashboard-cards">
          <Link to="/inventario" className="dashboard-card">
            <div className="card-icon">📦</div>
            <h3>Inventario</h3>
            <p>Gestionar productos y stock de frutas</p>
          </Link>

          <Link to="/pedidos" className="dashboard-card">
            <div className="card-icon">🛒</div>
            <h3>Pedidos</h3>
            <p>Registrar y hacer seguimiento de pedidos</p>
          </Link>
        </div>
      </div>
    </div>
  );
}