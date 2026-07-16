// Sistema de encriptación personalizada
const Encriptacion = {
    // Tabla de conversión
    tablaEncriptacion: {
        'A': '@1', 'E': '#2', 'I': '&3', 'O': '*4', 'U': '%5',
        'a': '@1', 'e': '#2', 'i': '&3', 'o': '*4', 'u': '%5'
    },
    
    tablaDesencriptacion: {
        '@1': 'a', '#2': 'e', '&3': 'i', '*4': 'o', '%5': 'u'
    },
    
    // Encriptar texto
    encriptar: function(texto) {
        const inicio = Date.now();
        let textoEncriptado = texto;
        
        for (let [original, encriptado] of Object.entries(this.tablaEncriptacion)) {
            textoEncriptado = textoEncriptado.split(original).join(encriptado);
        }
        
        const fin = Date.now();
        return {
            original: texto,
            encriptado: textoEncriptado,
            longitudOriginal: texto.length,
            longitudEncriptada: textoEncriptado.length,
            timestamp: new Date().toISOString(),
            tiempoProceso: fin - inicio
        };
    },
    
    // Desencriptar texto
    desencriptar: function(textoEncriptado) {
        let textoDesencriptado = textoEncriptado;
        
        for (let [encriptado, original] of Object.entries(this.tablaDesencriptacion)) {
            textoDesencriptado = textoDesencriptado.split(encriptado).join(original);
        }
        
        return {
            original: textoEncriptado,
            desencriptado: textoDesencriptado,
            timestamp: new Date().toISOString()
        };
    }
};

// Función hash simple para almacenar contraseñas (Desafío Extra)
function hashPersonalizado(password) {
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
        const char = password.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convertir a 32-bit integer
    }
    return hash.toString(16); // Convertir a hexadecimal
}

// Autenticación con hash
function registrarUsuarioHash(usuario, password) {
    const passwordHash = hashPersonalizado(password);
    const usuarios = JSON.parse(localStorage.getItem('usuarios_hash') || '[]');
    
    usuarios.push({
        username: usuario,
        passwordHash: passwordHash,
        fechaRegistro: new Date().toISOString()
    });
    
    localStorage.setItem('usuarios_hash', JSON.stringify(usuarios));
}

function autenticarUsuarioHash(username, password) {
    const usuarios = JSON.parse(localStorage.getItem('usuarios_hash') || '[]');
    const passwordHash = hashPersonalizado(password);
    
    return usuarios.some(u => u.username === username && u.passwordHash === passwordHash);
}