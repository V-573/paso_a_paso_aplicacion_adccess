import { useState, useEffect } from 'react';
import clienteAxios from '../api/axios';
import { construirFormData } from '../utils/usuarioMapper'; // Asegúrate de importar esto

export const useUsuarioForm = (id, isEditMode, navigate) => {
    const [formData, setFormData] = useState({
        nombre_completo: '', identificacion: '', email: '',
        password: '', confirmPassword: ''
    });
    const [rolSeleccionado, setRolSeleccionado] = useState('admin');
    const [miembros, setMiembros] = useState([]);
    const [vehiculos, setVehiculos] = useState([]);
    const [casaApto, setCasaApto] = useState('');
    const [foto, setFoto] = useState(null);
    const [preview, setPreview] = useState(null);
    const [enviando, setEnviando] = useState(false);

    useEffect(() => {
        if (isEditMode && id) {
            const cargarUsuario = async () => {
                try {
                    const res = await clienteAxios.get(`/auth/usuario/${id}`);
                    const u = res.data;
                    setRolSeleccionado(u.rol);
                    setFormData({
                        nombre_completo: u.nombre_completo || '',
                        identificacion: u.identificacion || '',
                        email: u.email || '',
                        password: '', 
                        confirmPassword: ''
                    });
                    if (u.casa_apto) setCasaApto(u.casa_apto);
                    if (u.rol === 'propietario') {
                        setMiembros(u.familiares || []);
                        setVehiculos(u.vehiculos || []);
                    }
                    if (u.foto) setPreview(`http://localhost:4000${u.foto}`);
                } catch (error) {
                    console.error("Error al cargar datos", error);
                }
            };
            cargarUsuario();
        }
    }, [id, isEditMode]);

    const submitForm = async (e) => {
        e.preventDefault();

    // --- VALIDACIÓN DE CÉDULA ---
    const cedula = formData.identificacion;
    const regexCedula = /^\d{5,10}$/; // Solo números, entre 5 y 10 caracteres

    if (!regexCedula.test(cedula)) {
        alert("La identificación debe ser solo números y tener entre 5 y 10 dígitos.");
        return; // Detiene el envío
    }

    // --- VALIDACIÓN DE CONTRASEÑAS (Opcional pero recomendada) ---
    if (!isEditMode || formData.password) {
        if (formData.password !== formData.confirmPassword) {
            alert("Las contraseñas no coinciden.");
            return;
        }
    }

    setEnviando(true);
        
        const data = construirFormData({ 
            formData, rolSeleccionado, miembros, vehiculos, casaApto, foto, preview, isEditMode 
        });

        try {
            const url = isEditMode ? `/auth/usuario/${id}` : '/auth/registro-admin';
            const metodo = isEditMode ? 'put' : 'post';
            await clienteAxios[metodo](url, data);
            alert("Operación exitosa");
            navigate('/usuarios');
        } catch (error) {
            alert(error.response?.data?.error || "Error en el servidor");
        } finally {
            setEnviando(false);
        }
    };

    return {
        state: { formData, rolSeleccionado, miembros, vehiculos, casaApto, foto, preview, enviando },
        actions: { setFormData, setRolSeleccionado, setMiembros, setVehiculos, setCasaApto, setFoto, setPreview, submitForm }
    };
};