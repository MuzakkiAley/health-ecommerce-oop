import Product from './Product.js';

class Supplement extends Product {
  constructor(id, name, price, stock, expiryDate, ingredients) {
    super(id, name, price, stock, 'supplement');
    this.expiryDate = expiryDate;
    this.ingredients = ingredients; // array
  }

  isExpired() {
    return new Date(this.expiryDate) < new Date();
  }

  hasIngredient(ingredient) {
    return this.ingredients
      .map(i => i.toLowerCase())
      .includes(ingredient.toLowerCase());
  }

  // Override calculateShipping
  calculateShipping() {
    // Supplement agak berat - ongkir lebih mahal
    return this.stock > 10 ? 8000 : 12000;
  }

  getInfo() {
    return {
      ...super.getInfo(),
      expiryDate: this.expiryDate,
      isExpired: this.isExpired(),
      ingredients: this.ingredients
    };
  }

  toString() {
    return `${super.toString()} | Exp: ${this.expiryDate} | Bahan: ${this.ingredients.join(', ')}`;
  }
}

export default Supplement;