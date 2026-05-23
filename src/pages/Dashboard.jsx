import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { obtenerProductos } from '../services/productoService';
import { obtenerPedidos } from '../services/pedidoService';

export default function Dashboard() {
  const { usuario } = useAuth();
  const [stats, setStats] = useState({
    totalProductos: 0,
    totalPedidos: 0,
    pedidosPendientes: 0,
    pedidosEntregados: 0
  });

  useEffect(() => {
    const cargarStats = async () => {
      try {
        const [productos, pedidos] = await Promise.all([
          obtenerProductos(),
          obtenerPedidos()
        ]);
        setStats({
          totalProductos: productos.data.length,
          totalPedidos: pedidos.data.length,
          pedidosPendientes: pedidos.data.filter(p => p.estado === 'PENDIENTE').length,
          pedidosEntregados: pedidos.data.filter(p => p.estado === 'ENTREGADO').length
        });
      } catch (err) {
        console.error('Error cargando stats', err);
      }
    };
    cargarStats();
  }, []);

  const hora = new Date().getHours();
  const saludo = hora < 12 ? 'Buenos días' : hora < 18 ? 'Buenas tardes' : 'Buenas noches';

  return (
    <div>
      <Navbar />
      <div className="page-container">

        {/* Bienvenida */}
        <div className="dashboard-hero">
          <div className="dashboard-hero-text">
            <span className="dashboard-saludo">{saludo} 👋</span>
            <h2>{usuario?.usuario}</h2>
            <p>Aquí tienes un resumen de hoy en ConMoras SAS</p>
          </div>
          <div className="dashboard-hero-icon">
          <img src="/mora.png" alt="ConMoras" style={{ height: '80px', opacity: 0.9 }} />
          </div>


        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card stat-green">
            <div className="stat-icon">📦</div>
            <div className="stat-info">
              <span className="stat-number">{stats.totalProductos}</span>
              <span className="stat-label">Productos en inventario</span>
            </div>
          </div>
          <div className="stat-card stat-blue">
            <div className="stat-icon">🛒</div>
            <div className="stat-info">
              <span className="stat-number">{stats.totalPedidos}</span>
              <span className="stat-label">Pedidos totales</span>
            </div>
          </div>
          <div className="stat-card stat-orange">
            <div className="stat-icon">⏳</div>
            <div className="stat-info">
              <span className="stat-number">{stats.pedidosPendientes}</span>
              <span className="stat-label">Pedidos pendientes</span>
            </div>
          </div>
          <div className="stat-card stat-teal">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <span className="stat-number">{stats.pedidosEntregados}</span>
              <span className="stat-label">Pedidos entregados</span>
            </div>
          </div>
        </div>

        {/* Accesos rápidos */}
        <h3 className="section-title">Accesos rápidos</h3>
        <div className="dashboard-cards">
          <Link to="/inventario" className="dashboard-card">
            <div className="card-icon">📦</div>
            <h3>Inventario</h3>
            <p>Gestionar productos y stock de frutas</p>
            <span className="card-arrow">→</span>
          </Link>
          <Link to="/pedidos" className="dashboard-card">
            <div className="card-icon">🛒</div>
            <h3>Pedidos</h3>
            <p>Registrar y hacer seguimiento de pedidos</p>
            <span className="card-arrow">→</span>
          </Link>
        </div>

      </div>
    </div>
  );
}