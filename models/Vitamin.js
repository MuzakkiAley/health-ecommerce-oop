import Product from './Product.js';

class Vitamin extends Product {
  constructor(id, name, price, stock, expiryDate, dosage) {
    super(id, name, price, stock, 'vitamin');
    this.expiryDate = expiryDate;
    this.dosage = dosage;
  }

  isExpired() {
    return new Date(this.expiryDate) < new Date();
  }

  // Override calculateShipping
  calculateShipping() {
    // Vitamin ringan - ongkir murah
    return this.stock > 10 ? 5000 : 8000;
  }

  getInfo() {
    return {
      ...super.getInfo(),
      expiryDate: this.expiryDate,
      isExpired: this.isExpired(),
      dosage: this.dosage
    };
  }

  toString() {
    return `${super.toString()} | Exp: ${this.expiryDate} | Dosis: ${this.dosage}`;
  }
}

export default Vitamin;