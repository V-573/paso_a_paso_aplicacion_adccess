export const construirFormData = (params) => {
    const { formData, rolSeleccionado, miembros, vehiculos, casaApto, foto, preview, isEditMode } = params;
    const data = new FormData();

    // 1. Campos básicos
    Object.keys(formData).forEach(key => {
        if (isEditMode && (key === 'password' || key === 'confirmPassword') && !formData[key]) return;
        if (key !== 'casa_apto' && formData[key]) data.append(key, formData[key]);
    });

    data.append('rol', rolSeleccionado);

    // 2. Foto Principal
    if (foto instanceof File) {
        data.append("foto", foto);
    } else if (isEditMode && preview) {
        const rutaRelativa = preview.replace("http://localhost:4000", "");
        data.append("fotoActual", rutaRelativa);
    }

    // 3. Datos de Propietario
    if (rolSeleccionado === "propietario") {
        data.append("casa_apto", casaApto);
        const miembrosLimpios = miembros.map((m) => ({
            id: m.id || null,
            nombre: m.nombre,
            identificacion: m.identificacion,
            relacion: m.relacion,
            foto: m.foto,
            tieneNuevaFoto: m.fotoArchivo instanceof File,
        }));

        data.append("familia", JSON.stringify(miembrosLimpios));
        data.append("vehiculos", JSON.stringify(vehiculos));

        miembros.forEach((m) => {
            if (m.fotoArchivo instanceof File) {
                data.append("fotosFamiliares", m.fotoArchivo);
            }
        });
    }

    return data; // IMPORTANTE: Solo retorna el objeto construido
};