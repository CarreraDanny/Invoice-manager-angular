import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Item } from '../../models/item';
import { CommonModule } from '@angular/common';  // <-- Importar CommonModule
@Component({
  selector: 'app-form-item',
  standalone: true,
  imports: [FormsModule, CommonModule],  
  templateUrl: './form-item.html',
  styleUrls: ['./form-item.css']
})
export class FormItemComponent {
  // Modelo del formulario
  newItem: Item = new Item(0, '', 0, 1);

  // Enviar el item creado al padre
  @Output() itemCreated = new EventEmitter<Item>();

  onSubmit() {
  if (
    !this.newItem.producto?.match(/^[a-zA-Z0-9 ]+$/) ||
    this.newItem.precio! <= 0 ||
    this.newItem.cantidad! <= 0
  ) {
    alert('Por favor, ingresa datos válidos. No se permiten caracteres especiales ni valores <= 0.');
    return;
  }
   // Emitimos el item al componente padre
    this.itemCreated.emit(this.newItem);

    // Reiniciamos el formulario
    this.newItem = new Item(0, '', 0, 1);
}

}
