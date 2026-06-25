import Product from './Product.js';

class MedicalEquipment extends Product {
  constructor(id, name, price, stock, warrantyMonths, brand) {
    super(id, name, price, stock, 'medical_equipment');
    this.warrantyMonths = warrantyMonths;
    this.brand = brand;
  }

  getWarrantyExpiry() {
    const expiry = new Date();
    expiry.setMonth(expiry.getMonth() + this.warrantyMonths);
    return expiry.toLocaleDateString('id-ID');
  }

  // Override calculateShipping
  calculateShipping() {
    // Alat medis berat & fragile - ongkir paling mahal
    return this.stock > 5 ? 25000 : 35000;
  }

  getInfo() {
    return {
      ...super.getInfo(),
      brand: this.brand,
      warrantyMonths: this.warrantyMonths,
      warrantyExpiry: this.getWarrantyExpiry()
    };
  }

  toString() {
    return `${super.toString()} | Brand: ${this.brand} | Garansi: ${this.warrantyMonths} bulan`;
  }
}

export default MedicalEquipment;