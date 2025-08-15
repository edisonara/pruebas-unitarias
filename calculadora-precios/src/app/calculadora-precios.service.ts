import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CalculadoraPreciosService {

  constructor() { }

  aplicarDescuento(precioBase: number, porcentajeDescuento: number): number | null {
    // Validación: si el precio base es negativo, retornar null
    if (precioBase < 0) {
      return null;
    }

    // Validación: si el porcentaje de descuento es negativo o mayor a 100, retornar null
    if (porcentajeDescuento < 0 || porcentajeDescuento > 100) {
      return null;
    }

    // Calcular el descuento
    const descuento = (precioBase * porcentajeDescuento) / 100;
    const precioFinal = precioBase - descuento;

    return precioFinal;
  }
}
