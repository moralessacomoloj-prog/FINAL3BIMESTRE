function showModule(modulo){

const content = document.getElementById("content");

switch(modulo){

case "registro":

content.innerHTML=`

<h2>Registro de Usuarios</h2>

<form id="formRegistro">

<div class="form-group">
<label>Nombre Completo</label>
<input type="text" id="nombre">
</div>

<div class="form-group">
<label>Correo</label>
<input type="email" id="correo">
</div>

<div class="form-group">
<label>Teléfono</label>
<input type="text" id="telefono">
</div>

<div class="form-group">
<label>DPI</label>
<input type="text" id="DPI">
</div>

<div class="form-group">
<label>Direccion</label>
<input type="text" id="direccion">
</div>

<div class="form-group">
<label>Genero</label>
<input type="text" id="genero" placeholder="Masculino o Femenino">
</div>

<div class="form-group">
<label>Carrera</label>
<input type="text" id="carrera">
</div>

<div class="form-group">
<label>Edad</label>
<input type="number" id="edad">
</div>

<div class="form-group">
<label>Pais</label>
<input type="text" id="pais">
</div>

<div class="form-group">
<label>Departamento</label>
<input type="text" id="departamento">
</div>

<div class="form-group">
<label>Municipio</label>
<input type="text" id="Municipio">
</div>

<div class="form-group">
<label>Fecha</label>
<input type="date" id="fecha">
</div>

<div class="form-group">
<label>Usuario</label>
<input type="text" id="usuario">
</div>

<div class="form-group">
<label>Contraseña</label>
<input type="password" id="password">

<div class="password-strength-container">
    <div class="strength-bar">
        <div id="nivel" class="strength-fill"></div>
    </div>
    <p id="textoSeguridad"></p>
</div>
</div>

<div class="form-group">
<label>Confirmar Contraseña</label>
<input type="password" id="confirmar">
</div>

<button type="submit">Registrar</button>

</form>

<p id="mensaje"></p>

`;

// Barra de fuerza de contraseña en tiempo real
document.getElementById("password").addEventListener("input", function(){
    mostrarBarraSeguridad(this.value);
});

// Guardar usuario al enviar el formulario
document.getElementById("formRegistro").addEventListener("submit", function(e){
    e.preventDefault();

    const usuario = {
        nombre: document.getElementById("nombre").value,
        email: document.getElementById("correo").value,
        telefono: document.getElementById("telefono").value,
        DPI: document.getElementById("DPI").value,
        Direccion: document.getElementById("direccion").value,
        Genero: document.getElementById("genero").value,
        Carrera: document.getElementById("carrera").value,
        Edad: document.getElementById("edad").value,
        Pais: document.getElementById("pais").value,
        Departamento: document.getElementById("departamento").value,
        Municipio: document.getElementById("Municipio").value,
        fecha: document.getElementById("fecha").value,
        username: document.getElementById("usuario").value,
        password: document.getElementById("password").value,
        confirmPassword: document.getElementById("confirmar").value
    };

    const resultado = validarRegistro(usuario);
    const mensaje = document.getElementById("mensaje");

    if (resultado.valido) {
        StorageManager.localStorage.guardarUsuario(usuario);
        CookieManager.iniciarSesion(usuario.username);
        mensaje.style.color = "green";
        mensaje.textContent = "¡Usuario registrado correctamente!";
        document.getElementById("formRegistro").reset();
        document.getElementById("nivel").style.width = "0%";
    } else {
        mensaje.style.color = "#8b2e1f";
        mensaje.innerHTML = resultado.errores.join("<br>");
    }
});

break;

case "login":

content.innerHTML=`

<h2>Login</h2>

<div class="form-group">
<label>Usuario</label>
<input type="text" id="loginUsuario" placeholder="Usuario">
</div>

<div class="form-group">
<label>Contraseña</label>
<input type="password" id="loginPassword" placeholder="Contraseña">
</div>

<button id="btnLogin">Ingresar</button>

<p id="mensajeLogin"></p>

`;

document.getElementById("btnLogin").addEventListener("click", function(){
    const username = document.getElementById("loginUsuario").value;
    const password = document.getElementById("loginPassword").value;
    const mensajeLogin = document.getElementById("mensajeLogin");

    const autenticado = autenticarUsuarioHash(username, password);

    if (autenticado) {
        mensajeLogin.style.color = "green";
        mensajeLogin.textContent = "Bienvenido, " + username;
        CookieManager.iniciarSesion(username);
    } else {
        mensajeLogin.style.color = "#8b2e1f";
        mensajeLogin.textContent = "Usuario o contraseña incorrectos";
    }
});

break;

case "dashboard":

content.innerHTML=`
<h2>Dashboard</h2>
<div id="dashboard-content"></div>
`;

StorageManager.sessionStorage.iniciarSesion();
Dashboard.actualizarDashboard();

break;

case "encriptacion":

content.innerHTML=`

<h2>Encriptación</h2>

<div class="form-group">
<label>Texto</label>
<textarea id="textoOriginal"></textarea>
</div>

<button id="btnEncriptar">Encriptar</button>
<button id="btnDesencriptar">Desencriptar</button>

<div class="form-group">
<label>Resultado</label>
<textarea id="textoResultado" readonly></textarea>
</div>

`;

document.getElementById("btnEncriptar").addEventListener("click", function(){
    const texto = document.getElementById("textoOriginal").value;
    const resultado = Encriptacion.encriptar(texto);
    document.getElementById("textoResultado").value = resultado.encriptado;
    StorageManager.localStorage.guardarTextoEncriptado(resultado.original, resultado.encriptado, "encriptar");
});

document.getElementById("btnDesencriptar").addEventListener("click", function(){
    const texto = document.getElementById("textoOriginal").value;
    const resultado = Encriptacion.desencriptar(texto);
    document.getElementById("textoResultado").value = resultado.desencriptado;
    StorageManager.localStorage.guardarTextoEncriptado(resultado.original, resultado.desencriptado, "desencriptar");
});

break;

case "regex":

content.innerHTML=`

<h2>Motor Regex</h2>

<div class="form-group">
<label>Expresión Regular</label>
<input type="text" id="regexInput" placeholder="Expresión Regular">
</div>

<div class="form-group">
<label>Texto a evaluar</label>
<textarea id="regexTexto"></textarea>
</div>

<button id="btnBuscar">Buscar</button>

<p id="regexResultado"></p>

`;

document.getElementById("btnBuscar").addEventListener("click", function(){
    const patron = document.getElementById("regexInput").value;
    const texto = document.getElementById("regexTexto").value;
    const resultadoEl = document.getElementById("regexResultado");

    try {
        const regex = new RegExp(patron, "g");
        const coincidencias = texto.match(regex);
        resultadoEl.style.color = "green";
        resultadoEl.textContent = coincidencias ? `Coincidencias: ${coincidencias.join(", ")}` : "Sin coincidencias";
    } catch (error) {
        resultadoEl.style.color = "#8b2e1f";
        resultadoEl.textContent = "Expresión regular inválida";
    }
});

break;

}

}

window.onload=function(){

showModule("registro");

}
