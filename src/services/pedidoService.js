import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/pedidos';

export const obtenerPedidos = () => axios.get(BASE_URL);

export const crearPedido = (pedido) => axios.post(BASE_URL, pedido);

export const actualizarEstadoPedido = (id, pedido) => axios.put(`${BASE_URL}/${id}`, pedido);

export const eliminarPedido = (id) => axios.delete(`${BASE_URL}/${id}`);