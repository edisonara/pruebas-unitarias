import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'calculadora-precios';
  
  productName: string = '';
  basePrice: number = 0;
  taxRate: number = 16;
  discountRate: number = 0;
  
  finalPrice: number | null = null;
  taxAmount: number = 0;
  discountAmount: number = 0;

  calculatePrice() {
    if (this.basePrice <= 0) {
      alert('Por favor ingrese un precio base válido');
      return;
    }

    // Calculate discount
    this.discountAmount = (this.basePrice * this.discountRate) / 100;
    const priceAfterDiscount = this.basePrice - this.discountAmount;

    // Calculate tax on discounted price
    this.taxAmount = (priceAfterDiscount * this.taxRate) / 100;

    // Calculate final price
    this.finalPrice = priceAfterDiscount + this.taxAmount;
  }
}
