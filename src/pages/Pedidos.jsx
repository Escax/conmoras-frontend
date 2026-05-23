import { useState, useEffect, useReducer } from 'react';
import Navbar from '../components/Navbar';
import { obtenerPedidos, crearPedido, actualizarEstadoPedido, eliminarPedido } from '../services/pedidoService';
import { obtenerProductos } from '../services/productoService';

// useReducer para manejar estado del formulario
const initialForm = {
  cliente: '',
  productoId: '',
  cantidad: ''
};

function formReducer(state, action) {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value };
    case 'RESET':
      return initialForm;
    default:
      return state;
  }
}

export default function Pedidos() {
  const [pedidos, setPedidos] = useState([]);
  const [productos, setProductos] = useState([]);
  const [form, dispatch] = useReducer(formReducer, initialForm);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [mensaje, setMensaje] = useState('');

  // useEffect para cargar datos al montar
  useEffect(() => {
    cargarPedidos();
    cargarProductos();
  }, []);

  const cargarPedidos = async () => {
    try {
      const res = await obtenerPedidos();
      setPedidos(res.data);
    } catch (err) {
      console.error('Error cargando pedidos', err);
    }
  };

  const cargarProductos = async () => {
    try {
      const res = await obtenerProductos();
      setProductos(res.data);
    } catch (err) {
      console.error('Error cargando productos', err);
    }
  };

  const handleChange = (e) => {
    dispatch({ type: 'SET_FIELD', field: e.target.name, value: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.cliente || !form.productoId || !form.cantidad) {
      setMensaje('error:Completa todos los campos');
      return;
    }
    try {
      await crearPedido({
        cliente: form.cliente,
        productoId: parseInt(form.productoId),
        cantidad: parseInt(form.cantidad),
        estado: 'PENDIENTE'
      });
      setMensaje('ok:Pedido registrado correctamente');
      dispatch({ type: 'RESET' });
      setMostrarForm(false);
      cargarPedidos();
    } catch (err) {
      const msg = err.response?.data?.message || 'Error al registrar el pedido';
      setMensaje('error:' + msg);
    }
  };

  const handleCambiarEstado = async (id, estadoActual) => {
    const siguienteEstado = {
      PENDIENTE: 'PREPARACION',
      PREPARACION: 'ENTREGADO',
      ENTREGADO: 'ENTREGADO'
    };
    const nuevoEstado = siguienteEstado[estadoActual];
    if (estadoActual === 'ENTREGADO') return;
    try {
      await actualizarEstadoPedido(id, { estado: nuevoEstado });
      setMensaje('ok:Estado actualizado a ' + nuevoEstado);
      cargarPedidos();
    } catch (err) {
      setMensaje('error:Error al actualizar estado');
    }
  };

  const handleEliminar = async (id) => {
    if (!confirm('¿Eliminar este pedido?')) return;
    try {
      await eliminarPedido(id);
      setMensaje('ok:Pedido eliminado');
      cargarPedidos();
    } catch (err) {
      setMensaje('error:Error al eliminar');
    }
  };

  const getBadgeClass = (estado) => {
    const clases = {
      PENDIENTE: 'badge badge-pendiente',
      PREPARACION: 'badge badge-preparacion',
      ENTREGADO: 'badge badge-entregado'
    };
    return clases[estado] || 'badge';
  };

  const tipoMensaje = mensaje.startsWith('ok:') ? 'success-msg' : 'error-msg';
  const textoMensaje = mensaje.replace(/^(ok:|error:)/, '');

  return (
    <div>
      <Navbar />
      <div className="page-container">
        <div className="page-header">
          <h2>🛒 Pedidos</h2>
          <button className="btn-primary" onClick={() => setMostrarForm(true)}
            style={{ width: 'auto' }}>
            + Nuevo Pedido
          </button>
        </div>

        {mensaje && (
          <div className={tipoMensaje} style={{ marginBottom: '1rem' }}>
            {textoMensaje}
          </div>
        )}

        {mostrarForm && (
          <div className="form-card">
            <h3>Registrar Pedido</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Cliente *</label>
                  <input name="cliente" value={form.cliente}
                    onChange={handleChange} placeholder="Nombre del cliente" />
                </div>
                <div className="form-group">
                  <label>Producto *</label>
                  <select name="productoId" value={form.productoId}
                    onChange={handleChange}>
                    <option value="">Seleccionar producto...</option>
                    {productos.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nombre} (Stock: {p.cantidad})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Cantidad *</label>
                  <input name="cantidad" type="number" value={form.cantidad}
                    onChange={handleChange} placeholder="Ej: 10" />
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn-primary"
                  style={{ width: 'auto' }}>
                  Guardar Pedido
                </button>
                <button type="button" className="btn-secondary"
                  onClick={() => setMostrarForm(false)}>
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Producto</th>
                <th>Cantidad</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {pedidos.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', color: '#999' }}>
                    No hay pedidos registrados
                  </td>
                </tr>
              ) : (
                pedidos.map((p) => (
                  <tr key={p.id}>
                    <td>{p.cliente}</td>
                    <td>{p.productoNombre}</td>
                    <td>{p.cantidad}</td>
                    <td>
                      <span className={getBadgeClass(p.estado)}>
                        {p.estado}
                      </span>
                    </td>
                    <td style={{ display: 'flex', gap: '0.5rem' }}>
                      {p.estado !== 'ENTREGADO' && (
                        <button className="btn-secondary"
                          onClick={() => handleCambiarEstado(p.id, p.estado)}>
                          ▶ Avanzar
                        </button>
                      )}
                      <button className="btn-danger"
                        onClick={() => handleEliminar(p.id)}>
                        🗑️ Eliminar
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}