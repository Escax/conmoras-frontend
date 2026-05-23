import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/productos';

export const obtenerProductos = () => axios.get(BASE_URL);

export const obtenerProductoPorId = (id) => axios.get(`${BASE_URL}/${id}`);

export const crearProducto = (producto) => axios.post(BASE_URL, producto);

export const actualizarProducto = (id, producto) => axios.put(`${BASE_URL}/${id}`, producto);

export const eliminarProducto = (id) => axios.delete(`${BASE_URL}/${id}`);