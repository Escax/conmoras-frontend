import { useState, useEffect, useReducer } from 'react';
import Navbar from '../components/Navbar';
import {
  obtenerProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto
} from '../services/productoService';

// useReducer para manejar el estado del formulario
const initialForm = {
  nombre: '',
  categoria: '',
  cantidad: '',
  fechaIngreso: '',
  fechaVencimiento: ''
};

function formReducer(state, action) {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value };
    case 'SET_PRODUCTO':
      return { ...action.producto };
    case 'RESET':
      return initialForm;
    default:
      return state;
  }
}

export default function Inventario() {
  const [productos, setProductos] = useState([]);
  const [form, dispatch] = useReducer(formReducer, initialForm);
  const [editandoId, setEditandoId] = useState(null);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [mensaje, setMensaje] = useState('');

  // useEffect para cargar productos al montar
  useEffect(() => {
    cargarProductos();
  }, []);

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
    if (!form.nombre || !form.categoria || !form.cantidad || !form.fechaIngreso) {
      setMensaje('error:Completa todos los campos obligatorios');
      return;
    }
    try {
      if (editandoId) {
        await actualizarProducto(editandoId, form);
        setMensaje('ok:Producto actualizado correctamente');
      } else {
        await crearProducto(form);
        setMensaje('ok:Producto creado correctamente');
      }
      dispatch({ type: 'RESET' });
      setEditandoId(null);
      setMostrarForm(false);
      cargarProductos();
    } catch (err) {
      setMensaje('error:Error al guardar el producto');
    }
  };

  const handleEditar = (producto) => {
    dispatch({ type: 'SET_PRODUCTO', producto });
    setEditandoId(producto.id);
    setMostrarForm(true);
  };

  const handleEliminar = async (id) => {
    if (!confirm('¿Eliminar este producto?')) return;
    try {
      await eliminarProducto(id);
      setMensaje('ok:Producto eliminado');
      cargarProductos();
    } catch (err) {
      setMensaje('error:Error al eliminar');
    }
  };

  const handleNuevo = () => {
    dispatch({ type: 'RESET' });
    setEditandoId(null);
    setMostrarForm(true);
  };

  const tipoMensaje = mensaje.startsWith('ok:') ? 'success-msg' : 'error-msg';
  const textoMensaje = mensaje.replace(/^(ok:|error:)/, '');

  return (
    <div>
      <Navbar />
      <div className="page-container">
        <div className="page-header">
          <h2>📦 Inventario de Frutas</h2>
          <button className="btn-primary" onClick={handleNuevo}
            style={{ width: 'auto' }}>
            + Nuevo Producto
          </button>
        </div>

        {mensaje && (
          <div className={tipoMensaje} style={{ marginBottom: '1rem' }}>
            {textoMensaje}
          </div>
        )}

        {mostrarForm && (
          <div className="form-card">
            <h3>{editandoId ? 'Editar Producto' : 'Nuevo Producto'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Nombre *</label>
                  <input name="nombre" value={form.nombre}
                    onChange={handleChange} placeholder="Ej: Mora" />
                </div>
                <div className="form-group">
                  <label>Categoría *</label>
                  <select name="categoria" value={form.categoria}
                    onChange={handleChange}>
                    <option value="">Seleccionar...</option>
                    <option value="Berries">Berries</option>
                    <option value="Tropicales">Tropicales</option>
                    <option value="Citricos">Cítricos</option>
                    <option value="Otros">Otros</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Cantidad *</label>
                  <input name="cantidad" type="number" value={form.cantidad}
                    onChange={handleChange} placeholder="Ej: 100" />
                </div>
                <div className="form-group">
                  <label>Fecha Ingreso *</label>
                  <input name="fechaIngreso" type="date" value={form.fechaIngreso}
                    onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Fecha Vencimiento</label>
                  <input name="fechaVencimiento" type="date"
                    value={form.fechaVencimiento} onChange={handleChange} />
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn-primary"
                  style={{ width: 'auto' }}>
                  {editandoId ? 'Actualizar' : 'Guardar'}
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
                <th>Fruta</th>
                <th>Categoría</th>
                <th>Stock</th>
                <th>Fecha Ingreso</th>
                <th>Fecha Vencimiento</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', color: '#999' }}>
                    No hay productos registrados
                  </td>
                </tr>
              ) : (
                productos.map((p) => (
                  <tr key={p.id}>
                    <td>{p.nombre}</td>
                    <td>{p.categoria}</td>
                    <td>{p.cantidad} kg</td>
                    <td>{p.fechaIngreso}</td>
                    <td>{p.fechaVencimiento || '—'}</td>
                    <td style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn-secondary"
                        onClick={() => handleEditar(p)}>
                        ✏️ Editar
                      </button>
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