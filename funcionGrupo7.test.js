const { aplicarCupon } = require('./funcionGrupo7');

test('Aplica cupón del 10% si el total supera 3000', () => {
  const productos = [
    { precio: 1000, cantidad: 4 },
  ];
  const cupon = { tipo: "porcentaje", valor: 10 };
  const resultado = aplicarCupon(productos, 0, cupon);
  expect(resultado).toBe(3600); // total 4000 - 10% = 3600
});

test('No aplica cupón si total es menor o igual a 3000', () => {
  const productos = [
    { precio: 500, cantidad: 2 },
  ];
  const cupon = { tipo: "porcentaje", valor: 10 };
  const resultado = aplicarCupon(productos, 0, cupon);
  expect(resultado).toBe(1000); // no aplica descuento
});
