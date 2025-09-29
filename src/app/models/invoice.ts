import { Cliente } from './cliente';
import { Compania } from './compania';
import { Item } from './item';

export class Invoice {
  id!: number;
  nombre!: string;
  cliente!: Cliente;
  compania!: Compania;
  items!: Item[]; // o any[] si todavía no tienes la clase InvoiceItem
}
