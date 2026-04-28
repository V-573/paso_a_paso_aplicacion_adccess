import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import clienteAxios from '../../api/axios';
import styles from './Login.module.css';

const Login = () => {
    const [credenciales, setCredenciales] = useState({ email: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredenciales({ ...credenciales, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const respuesta = await clienteAxios.post('/auth/login', credenciales);
            console.log("traido de backend",respuesta);
            // JWT: Guardamos el token para enviarlo en los Headers después
            localStorage.setItem('token', respuesta.data.token);
            
            // Guardamos el perfil para saber qué ROL tiene y qué mostrar
            localStorage.setItem('usuario', JSON.stringify(respuesta.data.usuario));

            navigate('/dashboard');
        } catch (error) {
            alert("Error al iniciar sesión: " + (error.response?.data?.error || "Servidor no responde"));
        }
    };

    return (
       <div className={styles.layoutContainer}>
            {/* Agregamos el div 'card' que envuelve la imagen y el form */}
            <div className={styles.card}>
                <section>
                    <div className={styles.imgFondo}></div>
                </section>
                
                <form className={styles.form} onSubmit={handleSubmit}>
                    <h2 className={styles.titleLogin}>LOGIN AD-CCESS</h2>
                    
                    <input 
                        name="email" 
                        type="email" 
                        placeholder="Correo electrónico" 
                        className={styles.input} // Clase aplicada
                        onChange={handleChange} 
                        required 
                    />
                    
                    <input 
                        name="password" 
                        type="password" 
                        placeholder="Contraseña" 
                        className={styles.input} // Clase aplicada
                        onChange={handleChange} 
                        required 
                    />
                    
                    <button type="submit" className={styles.btnPrimary}>
                        Iniciar Sesión
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;