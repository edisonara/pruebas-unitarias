import { TestBed } from '@angular/core/testing';
import { CalculadoraPreciosService } from './calculadora-precios.service';

describe('CalculadoraPreciosService', () => {
  let service: CalculadoraPreciosService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CalculadoraPreciosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // Prueba 1: Descuento estándar
  it('debe aplicar un descuento estándar correctamente', () => {
    const precioBase = 200;
    const porcentajeDescuento = 15;
    const resultadoEsperado = 170;
    
    const resultado = service.aplicarDescuento(precioBase, porcentajeDescuento);
    
    expect(resultado).toBe(resultadoEsperado);
  });

  // Prueba 2: Caso límite - descuento 0%
  it('debe retornar el precio base cuando el descuento es 0%', () => {
    const precioBase = 200;
    const porcentajeDescuento = 0;
    const resultadoEsperado = 200;
    
    const resultado = service.aplicarDescuento(precioBase, porcentajeDescuento);
    
    expect(resultado).toBe(resultadoEsperado);
  });

  // Prueba 3: Caso límite - descuento 100%
  it('debe retornar 0 cuando el descuento es 100%', () => {
    const precioBase = 200;
    const porcentajeDescuento = 100;
    const resultadoEsperado = 0;
    
    const resultado = service.aplicarDescuento(precioBase, porcentajeDescuento);
    
    expect(resultado).toBe(resultadoEsperado);
  });

  // Prueba 4: TDD - precio base negativo debe retornar null
  it('debe retornar null cuando el precio base es negativo', () => {
    const precioBase = -100;
    const porcentajeDescuento = 15;
    
    const resultado = service.aplicarDescuento(precioBase, porcentajeDescuento);
    
    expect(resultado).toBeNull();
  });
});
