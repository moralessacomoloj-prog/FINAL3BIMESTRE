// Gestión de cookies
const CookieManager = {
    // Crear cookie
    setCookie: function(nombre, valor, dias) {
        const fecha = new Date();
        fecha.setTime(fecha.getTime() + (dias * 24 * 60 * 60 * 1000));
        const expira = `expires=${fecha.toUTCString()}`;
        document.cookie = `${nombre}=${encodeURIComponent(valor)}; ${expira}; path=/`;
    },
    
    // Obtener cookie
    getCookie: function(nombre) {
        const nombreEQ = `${nombre}=`;
        const cookies = document.cookie.split(';');
        
        for (let cookie of cookies) {
            while (cookie.charAt(0) === ' ') {
                cookie = cookie.substring(1);
            }
            if (cookie.indexOf(nombreEQ) === 0) {
                return decodeURIComponent(cookie.substring(nombreEQ.length));
            }
        }
        return null;
    },
    
    // Eliminar cookie específica
    deleteCookie: function(nombre) {
        document.cookie = `${nombre}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    },
    
    // Eliminar todas las cookies
    deleteAllCookies: function() {
        const cookies = document.cookie.split(';');
        for (let cookie of cookies) {
            const nombre = cookie.split('=')[0].trim();
            this.deleteCookie(nombre);
        }
    },
    
    // Obtener todas las cookies
    getAllCookies: function() {
        const cookies = {};
        const cookieList = document.cookie.split(';');
        
        for (let cookie of cookieList) {
            const [nombre, valor] = cookie.trim().split('=');
            if (nombre) {
                cookies[nombre] = decodeURIComponent(valor);
            }
        }
        return cookies;
    },
    
    // Iniciar sesión y crear cookies de sesión
    iniciarSesion: function(username) {
        let visitas = parseInt(this.getCookie('visitas') || '0');
        visitas++;
        
        const ahora = new Date();
        const fechaStr = `${ahora.getDate()}/${ahora.getMonth() + 1}/${ahora.getFullYear()} ${ahora.getHours()}:${ahora.getMinutes()}`;
        
        this.setCookie('username', username, 30);
        this.setCookie('ultimo_acceso', fechaStr, 30);
        this.setCookie('visitas', visitas, 30);
        
        return { username, ultimoAcceso: fechaStr, visitas };
    },
    
    // Mostrar información de sesión
    mostrarInfoSesion: function() {
        const username = this.getCookie('username');
        const ultimoAcceso = this.getCookie('ultimo_acceso');
        const visitas = this.getCookie('visitas');
        
        if (username) {
            return {
                bienvenida: `Bienvenido nuevamente ${username}`,
                ultimoAcceso: `Último acceso: ${ultimoAcceso}`,
                visitas: `Número de visitas: ${visitas}`
            };
        }
        return null;
    }
};