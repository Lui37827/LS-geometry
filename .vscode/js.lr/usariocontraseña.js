function calcularImpuestos() {
}
function validarUsuario() {
    const usuarioDB = "maestro shifu "
    const claveDB = "1234";
    let user = prompt("Ingrese su usuario:");
    let pass = prompt("Ingrese su contraseña:");
    if (user === usuarioDB && pass === claveDB) {
        alert("¡Acceso permitido!");
    } else {
        alert("Error: Datos incorrectos.");
    }
}
validarUsuario();