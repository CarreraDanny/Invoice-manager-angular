export class Address {
  pais: string;
  ciudad: string;
  calle: string;
  numero: string;

  constructor(pais: string, ciudad: string, calle: string, numero: string) {
    this.pais = pais;
    this.ciudad = ciudad;
    this.calle = calle;
    this.numero = numero;
  }

  // Método opcional para mostrar la dirección completa en una sola línea
  fullAddress(): string {
    return `${this.calle} ${this.numero}, ${this.ciudad}, ${this.pais}`;
  }
}
