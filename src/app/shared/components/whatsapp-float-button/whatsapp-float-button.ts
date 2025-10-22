import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-whatsapp-float-button',
  imports:  [CommonModule],
  templateUrl: './whatsapp-float-button.html',
  styleUrl: './whatsapp-float-button.css'
})
export class WhatsappFloatButtonComponent {
  @Input() phoneNumber: string = ''; // Ej: '5491123456789'
  @Input() message: string = 'Hola! Me interesa obtener más información.';
  @Input() expanded: boolean = false;

  get whatsappUrl(): string {
    const encodedMessage = encodeURIComponent(this.message);
    return `https://wa.me/${this.phoneNumber}?text=${encodedMessage}`;
  }
}
