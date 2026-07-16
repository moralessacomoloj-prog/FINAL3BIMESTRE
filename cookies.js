// Expresiones regulares para validaciones
const validaciones = {
    nombreCompleto: /^[A-Za-záéíóúñÑ\s]{10,}$/,
    email: /^[a-zA-Z0-9._-]+@(gmail\.com|outlook\.com|yahoo\.com|edu\.gt)$/,
    telefono: /^[2-6][0-9]{7}$/,
    DPI:/^[0-9]{13}$/,
    Direccion: /^[A-Za-záéíóúñÑ0-9\s]{10,}$/,
    usuario: /^[A-Za-z][A-Za-z0-9]{7,14}$/,
    contraseña: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{10,}$/,
    genero: /^(masculino|femenino)$/i,
    texto: /^[A-Za-záéíóúñÑ\s]{2,}$/,
    edad: /^(1[89]|[2-9][0-9])$/
};

// Función para validar formulario de registro
function validarRegistro(usuario) {
    const errores = [];
    
    if (!validaciones.nombreCompleto.test(usuario.nombre)) {
        errores.push("Nombre completo: mínimo 10 caracteres, solo letras y espacios");
    }
    
    if (!validaciones.email.test(usuario.email)) {
        errores.push("Email: solo dominios gmail.com, outlook.com, yahoo.com, edu.gt");
    }
    
    if (!validaciones.telefono.test(usuario.telefono)) {
        errores.push("Teléfono: formato guatemalteco (8 dígitos)");
    }
    
     if (!validaciones.DPI.test(usuario.DPI)) {
        errores.push("DPI: formato guatemalteco (13 dígitos)");
    }

     if (!validaciones.Direccion.test(usuario.Direccion)) {
        errores.push("Direccion: mínimo 20 caracteres, mayúscula, minúscula, número, carácter especial");
    }

     if (!validaciones.genero.test(usuario.Genero)) {
        errores.push("Genero: escribe Masculino o Femenino");
    }

     if (!validaciones.texto.test(usuario.Carrera)) {
        errores.push("Carrera: campo obligatorio, solo letras");
    }

     if (!validaciones.edad.test(usuario.Edad)) {
        errores.push("Edad: solo mayores de 18");
    }

     if (!validaciones.texto.test(usuario.Pais)) {
        errores.push("Pais: campo obligatorio, solo letras");
    }

     if (!validaciones.texto.test(usuario.Departamento)) {
        errores.push("Departamento: tienes que poner tu departamento");
    }
    
     if (!validaciones.texto.test(usuario.Municipio)) {
        errores.push("Municipio: campo necesario");
    }

    if (!validaciones.usuario.test(usuario.username)) {
        errores.push("Usuario: 8-15 caracteres, iniciar con letra, incluir al menos un número");
    }
    
    if (!validaciones.contraseña.test(usuario.password)) {
        errores.push("Contraseña: mínimo 10 caracteres, mayúscula, minúscula, número, carácter especial");
    }
    
    if (usuario.password !== usuario.confirmPassword) {
        errores.push("Las contraseñas no coinciden");
    }
    
    return {
        valido: errores.length === 0,
        errores: errores
    };
}

// Analizador de seguridad de contraseñas
function analizarSeguridadPassword(password) {
    let fuerza = 0;
    
    if (password.length >= 10) fuerza++;
    if (/[A-Z]/.test(password)) fuerza++;
    if (/[a-z]/.test(password)) fuerza++;
    if (/[0-9]/.test(password)) fuerza++;
    if (/[@$!%*?&]/.test(password)) fuerza++;
    
    let nivel = "";
    let porcentaje = 0;
    
    if (fuerza <= 2) {
        nivel = "Débil";
        porcentaje = 20;
    } else if (fuerza <= 4) {
        nivel = "Media";
        porcentaje = 60;
    } else {
        nivel = "Fuerte";
        porcentaje = 100;
    }
    
    return { nivel, porcentaje };
}

// Mostrar barra de progreso de contraseña
function mostrarBarraSeguridad(password) {
    const analisis = analizarSeguridadPassword(password);
    const barra = document.getElementById('nivel');
    const texto = document.getElementById('textoSeguridad');
    
    if (barra) {
        barra.style.width = `${analisis.porcentaje}%`;
        barra.className = `strength-fill strength-${analisis.nivel.toLowerCase()}`;
    }
    
    if (texto) {
        texto.textContent = `Fortaleza: ${analisis.nivel}`;
    }
    
    return analisis;
}