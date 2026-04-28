import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import clienteAxios from "../../api/axios.js";
import Avatar from "../Avatar/Avatar.jsx";
import styles from './EditarPerfilUsuario.module.css';

const EditarPerfilUsuario = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [perfil, setPerfil] = useState(null);
  const [cargando, setCargando] = useState(true);

  const cargarPerfil = useCallback(async () => {
    try {
      setCargando(true);
      const token = localStorage.getItem("token");
      const res = await clienteAxios.get(`/auth/usuario/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPerfil(res.data);
    } catch (error) {
      console.error("Error al cargar perfil:", error);
      alert("Error al cargar perfil");
      navigate("/usuarios");
    } finally {
      setCargando(false);
    }
  }, [id, navigate]);

  useEffect(() => {
    if (id) cargarPerfil();
  }, [id, cargarPerfil]);

  if (cargando) return <p className={styles.loading}>Cargando...</p>;
  if (!perfil) return null;

  return (
    <div className={styles.perfilCard}>
      <header className={styles.perfilHeader}>
        <div className={styles.fotoContenedorPrincipal}>
          <Avatar
            src={perfil.foto}
            nombre={perfil.nombre_completo}
            size="120px"
            fontSize="3rem"
          />
        </div>

        <div className={styles.perfilTitulos}>
          <h2>{perfil.nombre_completo}</h2>
          <span className={styles.badgeRol}>{perfil.rol}</span>
          <div className={styles.accionesPerfil}>
            <button
              className={styles.btnEditMini}
              onClick={() => navigate(`/registrar-usuario/${perfil.id}`)}
            >
              <i className="ph ph-pencil"></i> Editar Perfil
            </button>
          </div>
        </div>
      </header>

      <section className={styles.infoBasica}>
        <h3>Información de Contacto</h3>
        <p><strong>Email:</strong> {perfil.email}</p>
        <p><strong>Identificación:</strong> {perfil.identificacion}</p>
        {perfil.casa_apto && (
          <p><strong>Casa/Apto:</strong> {perfil.casa_apto}</p>
        )}

        <p><strong>Telefono:</strong> {perfil.telefono}</p>
      </section>

      {perfil.rol === "propietario" && (
        <div className={styles.propietarioExtras}>
          <hr className={styles.divider} />
          <h3>Grupo Familiar</h3>
          <div className={styles.familiaGrid}>
            {perfil.familiares?.length > 0 ? (
              perfil.familiares.map((f) => (
                <div key={f.id || f.identificacion} className={styles.familiarCardMini}>
                  <img
                    src={f.foto ? `http://localhost:4000${f.foto}` : "/default-avatar.png"}
                    alt={f.nombre}
                    className={styles.fotoFamiliarMini}
                  />
                  <div className={styles.familiarInfo}>
                    <p><strong>{f.nombre}</strong></p>
                    <p>{f.relacion}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className={styles.noData}>No hay familiares registrados.</p>
            )}
          </div>

          <hr className={styles.divider} />
          <h3>Vehículos</h3>
          <ul className={styles.vehiculosLista}>
            {perfil.vehiculos?.length > 0 ? (
              perfil.vehiculos.map((v) => (
                <li key={v.id || v.placa}>
                  <i className="ph ph-car"></i> {v.placa} — {v.tipo} ({v.color})
                </li>
              ))
            ) : (
              <p className={styles.noData}>No hay vehículos registrados.</p>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default EditarPerfilUsuario;