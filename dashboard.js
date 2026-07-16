// Dashboard de estadísticas
const Dashboard = {
    // Generar estadísticas del sistema
    obtenerEstadisticas: function() {
        const usuarios = StorageManager.localStorage.obtenerUsuarios();
        const cookies = CookieManager.getAllCookies();
        const localStorageItems = localStorage.length;
        const historialEncriptacion = StorageManager.localStorage.obtenerHistorialEncriptacion();
        const estadisticasSesion = StorageManager.sessionStorage.getEstadisticasSesion();
        
        return {
            totalUsuarios: usuarios.length,
            totalCookies: Object.keys(cookies).length,
            localStorageItems: localStorageItems,
            sessionStorageItems: sessionStorage.length,
            textosEncriptados: historialEncriptacion.length,
            estadisticasSesion: estadisticasSesion
        };
    },
    
    // Generar tabla de usuarios
    generarTablaUsuarios: function() {
        const usuarios = StorageManager.localStorage.obtenerUsuarios();
        let html = '<table class="tabla-reportes">';
        html += '<thead><tr>';
        html += '<th>Usuario</th><th>Fecha Registro</th><th>Último Acceso</th>';
        html += '</tr></thead><tbody>';
        
        for (let usuario of usuarios) {
            const cookiesInfo = CookieManager.getAllCookies();
            const ultimoAcceso = cookiesInfo.ultimo_acceso || 'No registrado';
            
            html += '<tr>';
            html += `<td>${usuario.username}</td>`;
            html += `<td>${new Date(usuario.fechaRegistro).toLocaleString()}</td>`;
            html += `<td>${ultimoAcceso}</td>`;
            html += '</tr>';
        }
        
        html += '</tbody></table>';
        return html;
    },
    
    // Actualizar dashboard
    actualizarDashboard: function() {
        const estadisticas = this.obtenerEstadisticas();
        const dashboardHTML = `
            <div class="dashboard-stats">
                <div class="stat-card">
                    <h3>Usuarios Registrados</h3>
                    <p>${estadisticas.totalUsuarios}</p>
                </div>
                <div class="stat-card">
                    <h3>Cookies Activas</h3>
                    <p>${estadisticas.totalCookies}</p>
                </div>
                <div class="stat-card">
                    <h3>localStorage Items</h3>
                    <p>${estadisticas.localStorageItems}</p>
                </div>
                <div class="stat-card">
                    <h3>sessionStorage Items</h3>
                    <p>${estadisticas.sessionStorageItems}</p>
                </div>
                <div class="stat-card">
                    <h3>Textos Encriptados</h3>
                    <p>${estadisticas.textosEncriptados}</p>
                </div>
            </div>
            <div class="dashboard-sesion">
                <h3>Estadísticas de Sesión Actual</h3>
                <p>Tiempo de permanencia: ${estadisticas.estadisticasSesion.tiempoPermanencia}</p>
                <p>Páginas visitadas: ${estadisticas.estadisticasSesion.paginasVisitadas}</p>
            </div>
            <div class="dashboard-reportes">
                <h3>Reporte de Usuarios</h3>
                ${this.generarTablaUsuarios()}
            </div>
        `;
        
        const dashboardContainer = document.getElementById('dashboard-content');
        if (dashboardContainer) {
            dashboardContainer.innerHTML = dashboardHTML;
        }
    }
};