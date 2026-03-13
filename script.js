// Función lógica separada para poder hacerle pruebas unitarias
function validarRegistro(nombre, email) {
    if (!nombre || !email) return false;
    if (!email.includes('@')) return false;
    return true;
}

// Lógica del navegador (protegida para que no falle en el entorno de pruebas de Node)
if (typeof window !== 'undefined') {
    document.getElementById('registroForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        
        // Simulación de Logging
        console.log(`[INFO] Intento de registro: ${email}`);

        if (validarRegistro(nombre, email)) {
            document.getElementById('mensaje').innerText = "¡Registro exitoso!";
            document.getElementById('mensaje').style.color = "green";
            console.log(`[SUCCESS] Registro completado para: ${email}`);
        } else {
            document.getElementById('mensaje').innerText = "Error en los datos.";
            document.getElementById('mensaje').style.color = "red";
            console.error(`[ERROR] Fallo de validación para: ${nombre}`);
        }
    });
}

// Exportar para Jest
if (typeof module !== 'undefined') {
    module.exports = { validarRegistro };
}