import { Cliente } from '../models/cliente';
import { Compania } from '../models/compania';
import { Address } from '../models/address';
import{Item} from '../models/item';
export const invoiceData = {
  id: 1,
  nombre: 'Factura 001',
  cliente: new Cliente(
    1,
    'Juan',
    'Pérez',
    new Address('Ecuador', 'Quito', 'Av. Amazonas', '1234'),
    'juan.perez@gmail.com'
  ),
  compania: new Compania(
    'Tetron S.A.',
    '8234567825'
  ),
  items: [
    new Item(1, 'Laptop Lenovo', 10, 2),
    new Item(2, 'Microsoft Surface', 15, 1),
    new Item(3, 'Laptop LG', 7, 5)
  ]
};
