import React, { useState } from 'react';
import styles from './RegistrarUsuario.module.css';

const SeccionPropietario = ({ 
    miembros, setMiembros, 
    vehiculos, setVehiculos, 
    casaApto, setCasaApto 
}) => {
    // Estados locales para los mini-formularios
    const [nuevoMiembro, setNuevoMiembro] = useState({ 
        nombre: '', identificacion: '', relacion: 'otro',
        fotoArchivo: null, // El archivo real (File)
        preview: null     // La URL temporal (blob)
    });

    const [nuevoVehiculo, setNuevoVehiculo] = useState({ placa: '', tipo: 'carro', color: '' });

// Manejador para la foto del familiar
    const handleFotoFamiliar = (e) => {
        const file = e.target.files[0];
        if (file) {
            setNuevoMiembro({
                ...nuevoMiembro,
                fotoArchivo: file,
                // Creamos una URL temporal para mostrarla en pantalla inmediatamente
                preview: URL.createObjectURL(file)
            });
        }
    };


  const agregarMiembro = () => {
        if (!nuevoMiembro.nombre || !nuevoMiembro.identificacion) return alert("Nombre e ID obligatorios");
        
        // Añadimos el miembro completo a la lista principal
        setMiembros([...miembros, nuevoMiembro]);
        
        // Reseteamos el mini-formulario (limpiamos inputs y fotos)
        setNuevoMiembro({ nombre: '', identificacion: '', relacion: 'otro', fotoArchivo: null, preview: null });
        // Importante: resetear el input file en el DOM si es necesario (ver JSX)
    };

    const agregarVehiculo = () => {
        if (!nuevoVehiculo.placa) return alert("La placa es obligatoria");
        setVehiculos([...vehiculos, nuevoVehiculo]);
        setNuevoVehiculo({ placa: '', tipo: 'carro', color: '' });
    };

    return (
        <div className={styles.propietarioGrid}>
            <h3 className={styles.sectionTitle}>Ubicación</h3>
            <input className={styles.input} placeholder="Número de Casa/Apto" value={casaApto} onChange={(e) => setCasaApto(e.target.value)} required />

            {/* FAMILIARES */}
            <h3 className={styles.sectionTitle}>Miembros de la Familia</h3>
            
            {/* Contenedor del mini-formulario mejorado */}
            <div className={styles.subFormFamiliar}>
                <div className={styles.inputsMiembro}>
                    <input className={styles.input} placeholder="Nombre" value={nuevoMiembro.nombre} onChange={(e) => setNuevoMiembro({...nuevoMiembro, nombre: e.target.value})} />
                    <input className={styles.input} placeholder="ID/Identificación" value={nuevoMiembro.identificacion} onChange={(e) => setNuevoMiembro({...nuevoMiembro, identificacion: e.target.value})} />
                    
                    {/* SELECTOR DE RELACIÓN */}
                    <select 
                        className={styles.select} 
                        value={nuevoMiembro.relacion} 
                        onChange={(e) => setNuevoMiembro({...nuevoMiembro, relacion: e.target.value})}
                    >
                        <option value="esposo">Esposo</option>
                        <option value="esposa">Esposa</option>
                        <option value="hijo">Hijo</option>
                        <option value="hija">Hija</option>
                        <option value="padre">Padre</option>
                        <option value="madre">Madre</option>
                        <option value="abuelo">Abuelo</option>
                        <option value="abuela">Abuela</option>
                        <option value="otro">Otro</option>
                    </select>
                    
                    
                    {/* <input className={styles.input} placeholder="Relación (Hijo, Esposa...)" value={nuevoMiembro.relacion} onChange={(e) => setNuevoMiembro({...nuevoMiembro, relacion: e.target.value})} /> */}
                </div>
                
                {/* Sección de Carga de Foto para el Familiar */}
                <div className={styles.fotoFamiliarInput}>
                    <label htmlFor="fotoFamiliar" className={styles.labelFoto}>
                        {nuevoMiembro.preview ? (
                            <img src={nuevoMiembro.preview} alt="Vista previa" className={styles.miniPreview} />
                        ) : (
                            <div className={styles.placeholderFotoFamiliar}>📸</div>
                        )}
                        <span>Subir Foto</span>
                    </label>
                    <input 
                        type="file" 
                        id="fotoFamiliar" 
                        accept="image/*" 
                        hidden 
                        onChange={handleFotoFamiliar} 
                    />
                </div>
                
                <button type="button" className={styles.btnSecondary} onClick={agregarMiembro}>+ Añadir a la Lista</button>
            </div>

            {/* Lista Resumen Mejorada con Foto */}
            <ul className={styles.listaResumen}>
                {miembros.map((m, i) => (
                    <li key={i} className={styles.itemFamiliar}>
                        <div className={styles.infoFamiliarLista}>
                            {m.preview ? (
                                <img src={m.preview} alt="Familiar" className={styles.avatarMiniLista} />
                            ) : (
                                <div className={styles.avatarPlaceholderLista}>?</div>
                            )}
                            <span>{m.nombre} ({m.relacion})</span>
                        </div>
                        <span className={styles.btnEliminarLista} onClick={() => setMiembros(miembros.filter((_, idx) => idx !== i))}>❌</span>
                    </li>
                ))}
            </ul>

            {/* VEHÍCULOS (se mantiene igual) */}
            <h3 className={styles.sectionTitle}>Vehículos</h3>
            <div className={styles.subForm}>
                <input className={styles.input} placeholder="Placa" value={nuevoVehiculo.placa} onChange={(e) => setNuevoVehiculo({...nuevoVehiculo, placa: e.target.value})} />
               {/* SELECTOR DE TIPO DE VEHÍCULO */}
                <select 
                    className={styles.select} 
                    value={nuevoVehiculo.tipo} 
                    onChange={(e) => setNuevoVehiculo({...nuevoVehiculo, tipo: e.target.value})}
                >
                    <option value="carro">Carro</option>
                    <option value="moto">Moto</option>
                </select>
                {/* <input className={styles.input} placeholder="Tipo (Carro/Moto)" value={nuevoVehiculo.tipo} onChange={(e) => setNuevoVehiculo({...nuevoVehiculo, tipo: e.target.value})} /> */}
                <button type="button" className={styles.btnSecondary} onClick={agregarVehiculo}>+ Añadir</button>
            </div>
            <ul className={styles.listaResumen}>
                {vehiculos.map((v, i) => (
                    <li key={i}>{v.placa} - {v.tipo} <span onClick={() => setVehiculos(vehiculos.filter((_, idx) => idx !== i))}>❌</span></li>
                ))}
            </ul>
        </div>
    );
};

export default SeccionPropietario;