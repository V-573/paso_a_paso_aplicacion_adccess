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

export default clienteAxios;