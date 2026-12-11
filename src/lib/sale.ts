/**
 * No hay promoción. El Black Friday de noviembre 2026 se retiró:
 * el precio cobrado es el de lista, y el HTML inicial no anticipa un descuento.
 */
export function isSaleActive(): boolean {
  return false;
}

/** Lo que se cobra. Siempre el precio de lista. */
export function offerPrice(listPrice: number): number {
  return listPrice;
}
