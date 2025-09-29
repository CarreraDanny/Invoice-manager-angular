export class Item {
  id!: number;
  producto!: string;
  precio!: number;
  cantidad!: number;

  constructor(id: number, producto: string, precio: number, cantidad: number) {
    this.id = id;
    this.producto = producto;
    this.precio = precio;
    this.cantidad = cantidad;
  }

  // Método opcional para calcular el total de este item
  total(): number {
    return this.precio * this.cantidad;
  }
}
