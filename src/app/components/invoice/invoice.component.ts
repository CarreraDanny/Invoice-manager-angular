import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Invoice } from '../../models/invoice';
import { InvoiceService } from '../../services/invoice.service';
import { FormItemComponent } from '../form-item/form-item';
import { Item } from '../../models/item';
@Component({
  selector: 'app-invoice',
  standalone: true,
  templateUrl: './invoice.html',
  styleUrls: ['./invoice.css'],
  imports: [CommonModule, FormItemComponent],
})
export class InvoiceComponent implements OnInit {
  invoice!: Invoice;
  totalFactura: number = 0;

  constructor(private service: InvoiceService) {}

  ngOnInit(): void {
    this.invoice = this.service.getInvoice();
    this.calcularTotal();
  }

  // 🔹 Método para eliminar un producto por su id
  removeItem(id: number): void {
    this.invoice.items = this.invoice.items.filter(item => item.id !== id);
    this.calcularTotal(); // recalcula el total automáticamente
  }
  addItem(newItem: Item) {
    // asignamos ID automático
    newItem.id = this.invoice.items.length + 1;
    this.invoice.items.push(newItem);
    this.calcularTotal();
  }

  // 🔹 Método para calcular el total
  private calcularTotal(): void {
    this.totalFactura =
      this.invoice.items?.reduce((acc, item) => acc + item.total(), 0) ?? 0;
  }
}
