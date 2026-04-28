import axios from 'axios';

const clienteAxios = axios.create({
    baseURL: 'http://localhost:4000/api'
});


// INTERCEPTOR: Antes de que salga cualquier petición al servidor...
clienteAxios.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            // Agregamos el token a los Headers de forma automática
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);


// INTERCEPTOR DE RESPUESTA: Maneja errores globales (como token expirado)
clienteAxios.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && (error.response.status === 401 || error.response.status === 403)) {
            // Si el token no sirve, limpiamos y redirigimos
            localStorage.removeItem('token');
            localStorage.removeItem('usuario');
            window.location.href = '/login'; 
        }
        return Promise.reject(error);
    }
);
export default clienteAxios;