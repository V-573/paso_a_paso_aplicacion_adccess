import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useUsuarioForm } from "../../hooks/useUsuariosForm";
import SeccionPropietario from "./seccionPropietario.jsx";
import styles from "./RegistrarUsuario.module.css";

const RegistrarUsuario = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);
  const { state, actions } = useUsuarioForm(id, isEditMode, navigate);

  const handleInputChange = (e) => {
    actions.setFormData({ ...state.formData, [e.target.name]: e.target.value });
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>
          {isEditMode ? "Editar Usuario" : "Nuevo Registro"}
        </h1>

        
          <div className={styles.roleSelector}>

<div className={styles.roleGroup}>



            {["admin", "conserje", "propietario"].map((rol) => (
              <button
                key={rol}
                type="button"
                className={`${styles.roleBtn} ${state.rolSeleccionado === rol ? styles.roleBtnActive : ""}`}
                onClick={() => !isEditMode && actions.setRolSeleccionado(rol)}
              >
                {rol.toUpperCase()}
              </button>
            ))}

</div>

          </div>

        <form className={styles.formGrid} onSubmit={actions.submitForm}>
          {/* SELECTOR DE ROLES INTEGRADO */}


          <h3 className={styles.sectionTitle}>Información General</h3>

          <div className={styles.inputGroup}>
            <input
              className={styles.input}
              name="nombre_completo"
              value={state.formData.nombre_completo}
              placeholder="Nombre Completo"
              onChange={handleInputChange}
              required
            />
            {/* El input de identificación ahora tiene validación visual simple también */}
            <input
              className={styles.input}
              name="identificacion"
              type="text"
              pattern="\d{5,10}"
              title="Debe tener entre 5 y 10 números"
              value={state.formData.identificacion}
              placeholder="Identificación (5-10 dígitos)"
              onChange={handleInputChange}
              required
            />
            <input
              className={styles.input}
              type="email"
              name="email"
              value={state.formData.email}
              placeholder="Correo"
              onChange={handleInputChange}
              required
            />
            <input
              className={styles.input}
              type="tel"
              name="telefono"
              value={state.formData.telefono}
              placeholder="Numero de telefono"
              onChange={handleInputChange}
              required
            />

            <div
              className={styles.photoSection}
              onClick={() => document.getElementById("foto-input").click()}
            >
              {state.preview ? (
                <img
                  src={state.preview}
                  className={styles.previewImg}
                  alt="Preview"
                />
              ) : (
                <span>📸</span>
              )}
              <p>Click para foto</p>
              <input
                type="file"
                id="foto-input"
                hidden
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    actions.setFoto(file);
                    actions.setPreview(URL.createObjectURL(file));
                  }
                }}
              />
            </div>
          </div>

          {state.rolSeleccionado === "propietario" && (
            <SeccionPropietario
              miembros={state.miembros}
              setMiembros={actions.setMiembros}
              vehiculos={state.vehiculos}
              setVehiculos={actions.setVehiculos}
              casaApto={state.casaApto}
              setCasaApto={actions.setCasaApto}
            />
          )}

          <h3 className={styles.sectionTitle}>Seguridad</h3>
          <div className={styles.inputGroup}>
            <input
              className={styles.input}
              type="password"
              name="password"
              placeholder="Contraseña"
              onChange={handleInputChange}
              required={!isEditMode}
            />
            <input
              className={styles.input}
              type="password"
              name="confirmPassword"
              placeholder="Confirmar"
              onChange={handleInputChange}
              required={!isEditMode}
            />
          </div>

          <div className={styles.footer}>
            <button
              type="button"
              className={styles.roleBtn}
              onClick={() => navigate(-1)}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className={styles.btnSubmit}
              disabled={state.enviando}
            >
              {state.enviando
                ? "Procesando..."
                : isEditMode
                  ? "Guardar Cambios"
                  : "Registrar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegistrarUsuario;
