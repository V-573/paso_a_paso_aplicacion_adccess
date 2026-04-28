

import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import clienteAxios from '../../api/axios';
import Avatar from '../../components/Avatar/Avatar'; // Ajusta la ruta
import styles from './Usuarios.module.css';

const Usuarios = () => {
    const [usuarios, setUsuarios] = useState([]);
    const [cargando, setCargando] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const obtenerUsuarios = async () => {
            try {
                    const respuesta = await clienteAxios.get('/auth/usuarios');
                setUsuarios(respuesta.data);
            } catch (error) {
                console.error("Error al obtener usuarios:", error);
            } finally {
                setCargando(false);
            }
        };
        obtenerUsuarios();
    }, []);

    const eliminarUser = async (id, nombre) => {
        if (!window.confirm(`¿Estás seguro de eliminar a ${nombre}?`)) return;

        try {
            const token = localStorage.getItem('token');
            await clienteAxios.delete(`/auth/usuario/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUsuarios(usuarios.filter(u => u.id !== id));
        } catch (error) {
            alert("No se pudo eliminar el usuario");
        }
    };

    return (
        
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Gestión de Usuarios</h1>
                <button 
                    className={styles.btnPrimary} 
                    onClick={() => navigate('/usuarios/nuevo')}
                >
                    <i className="ph ph-user-plus"></i>
                    <span>Nuevo Usuario</span>
                </button>
            </header>

            <div className={styles.tableWrapper}>
                <table className={styles.table}>
                    <thead className={styles.thead}>
                        <tr>
                            <th>Nombre</th>
                            <th>Rol</th>
                            <th>Correo</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cargando ? (
                            <tr><td colSpan="4" style={{ textAlign: 'center', padding: '2rem' }}>Cargando...</td></tr>
                        ) : (
                            usuarios.map((usuario) => (
                                <tr key={usuario.id} className={styles.row}>
                                    <td className={styles.cell}>
                                        <div className={styles.userInfo}>
                                            <Avatar 
                                                src={usuario.foto} 
                                                nombre={usuario.nombre_completo} 
                                                size="35px" 
                                            />
                                            <Link to={`/usuario/${usuario.id}`} className={styles.userName}>
                                                {usuario.nombre_completo}
                                            </Link>
                                        </div>
                                    </td>
                                    <td className={styles.cell}>
                                        <span className={styles.roleTag}>{usuario.rol}</span>
                                    </td>
                                    <td className={styles.cell}>{usuario.email}</td>
                                    <td className={styles.cell}>
                                        <button 
                                            className={styles.btnDelete}
                                            onClick={() => eliminarUser(usuario.id, usuario.nombre_completo)}
                                        >
                                            <i className="ph ph-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Usuarios;