const { validarRegistro } = require('./script');

test('Valida correctamente un usuario y correo válido', () => {
    expect(validarRegistro('Juan', 'juan@ejemplo.com')).toBe(true);
});

test('Falla si el correo no tiene arroba', () => {
    expect(validarRegistro('Juan', 'juanejemplo.com')).toBe(false);
});

test('Falla si faltan datos', () => {
    expect(validarRegistro('', '')).toBe(false);
});