export class Compania {
  nombre!: string;
  numeroFiscal!: string;

  constructor(nombre: string, numeroFiscal: string) {
    this.nombre = nombre;
    this.numeroFiscal = numeroFiscal;
  }
}
