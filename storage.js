// Gestión de localStorage y sessionStorage
const StorageManager = {
    // ========== localStorage ==========
    localStorage: {
        // Guardar usuario
        guardarUsuario: function(usuario) {
            let usuarios = this.obtenerUsuarios();
            usuarios.push({
                ...usuario,
                fechaRegistro: new Date().toISOString(),
                id: Date.now()
            });
            localStorage.setItem('usuarios', JSON.stringify(usuarios));
        },
        
        // Obtener todos los usuarios
        obtenerUsuarios: function() {
            const usuarios = localStorage.getItem('usuarios');
            return usuarios ? JSON.parse(usuarios) : [];
        },
        
        // Editar usuario
        editarUsuario: function(id, datosActualizados) {
            let usuarios = this.obtenerUsuarios();
            const index = usuarios.findIndex(u => u.id === id);
            if (index !== -1) {
                usuarios[index] = { ...usuarios[index], ...datosActualizados };
                localStorage.setItem('usuarios', JSON.stringify(usuarios));
                return true;
            }
            return false;
        },
        
        // Eliminar usuario
        eliminarUsuario: function(id) {
            let usuarios = this.obtenerUsuarios();
            usuarios = usuarios.filter(u => u.id !== id);
            localStorage.setItem('usuarios', JSON.stringify(usuarios));
        },
        
        // Buscar usuario
        buscarUsuario: function(termino) {
            const usuarios = this.obtenerUsuarios();
            return usuarios.filter(u => 
                u.username.toLowerCase().includes(termino.toLowerCase()) ||
                u.nombre.toLowerCase().includes(termino.toLowerCase())
            );
        },
        
        // Guardar preferencias visuales
        guardarPreferencias: function(preferencias) {
            localStorage.setItem('preferencias', JSON.stringify(preferencias));
        },
        
        // Obtener preferencias
        obtenerPreferencias: function() {
            const pref = localStorage.getItem('preferencias');
            return pref ? JSON.parse(pref) : { tema: 'claro', idioma: 'es' };
        },
        
        // Guardar historial de encriptación
        guardarTextoEncriptado: function(textoOriginal, textoEncriptado, tipo) {
            let historial = this.obtenerHistorialEncriptacion();
            historial.push({
                original: textoOriginal,
                encriptado: textoEncriptado,
                tipo: tipo,
                fecha: new Date().toISOString()
            });
            localStorage.setItem('historial_encriptacion', JSON.stringify(historial));
        },
        
        // Obtener historial de encriptación
        obtenerHistorialEncriptacion: function() {
            const historial = localStorage.getItem('historial_encriptacion');
            return historial ? JSON.parse(historial) : [];
        },
        
        // Exportar datos a JSON
        exportarDatos: function() {
            const datos = {
                usuarios: this.obtenerUsuarios(),
                preferencias: this.obtenerPreferencias(),
                historialEncriptacion: this.obtenerHistorialEncriptacion()
            };
            return JSON.stringify(datos, null, 2);
        }
    },
    
    // ========== sessionStorage ==========
    sessionStorage: {
        // Iniciar sesión (tiempo de permanencia)
        iniciarSesion: function() {
            sessionStorage.setItem('inicio_sesion', Date.now());
            this.incrementarPaginasVisitadas();
        },
        
        // Obtener tiempo de permanencia
        getTiempoPermanencia: function() {
            const inicio = sessionStorage.getItem('inicio_sesion');
            if (inicio) {
                const tiempo = Math.floor((Date.now() - parseInt(inicio)) / 1000);
                const minutos = Math.floor(tiempo / 60);
                const segundos = tiempo % 60;
                return `${minutos}m ${segundos}s`;
            }
            return '0m 0s';
        },
        
        // Incrementar páginas visitadas
        incrementarPaginasVisitadas: function() {
            let paginas = parseInt(sessionStorage.getItem('paginas_visitadas') || '0');
            paginas++;
            sessionStorage.setItem('paginas_visitadas', paginas);
        },
        
        // Registrar acción
        registrarAccion: function(accion) {
            let acciones = JSON.parse(sessionStorage.getItem('acciones') || '[]');
            acciones.push({
                accion: accion,
                timestamp: new Date().toISOString()
            });
            sessionStorage.setItem('acciones', JSON.stringify(acciones));
        },
        
        // Obtener estadísticas de sesión
        getEstadisticasSesion: function() {
            return {
                tiempoPermanencia: this.getTiempoPermanencia(),
                paginasVisitadas: sessionStorage.getItem('paginas_visitadas') || 0,
                acciones: JSON.parse(sessionStorage.getItem('acciones') || '[]')
            };
        },
        
        // Limpiar sesión
        limpiarSesion: function() {
            sessionStorage.clear();
        }
    }
};