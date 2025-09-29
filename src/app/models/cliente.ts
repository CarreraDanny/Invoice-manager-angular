import { Address } from "./address";

export class Cliente {
  id: number;
  nombre: string;
  apellido: string;
  address: Address;
  email: string; 

  constructor(id: number, nombre: string, apellido: string, address: Address, email?: string) {
    this.id = id;
    this.nombre = nombre;
    this.apellido = apellido;
    this.address = address;
    this.email = email || '';
  }
}
