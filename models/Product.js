class Product {
  // Private fields
  #price;
  #stock;
  #observers;

  constructor(id, name, price, stock, category) {
    this.id = id;
    this.name = name;
    this.#price = price;
    this.#stock = stock;
    this.category = category;
    this.#observers = [];
    this.createdAt = new Date();
  }

  // ===============================
  // GETTERS & SETTERS (Encapsulation)
  // ===============================

  get price() {
    return this.#price;
  }

  set price(newPrice) {
    if (newPrice < 0) throw new Error("Harga tidak boleh negatif.");
    this.#price = newPrice;
  }

  get stock() {
    return this.#stock;
  }

  set stock(newStock) {
    if (newStock < 0) throw new Error("Stok tidak boleh negatif.");
    this.#stock = newStock;
    // Notify observers setiap stok berubah
    this.#notifyObservers();
  }

  // ===============================
  // OBSERVER PATTERN
  // ===============================

  subscribe(observer) {
    this.#observers.push(observer);
  }

  unsubscribe(observer) {
    this.#observers = this.#observers.filter(obs => obs !== observer);
  }

  #notifyObservers() {
    this.#observers.forEach(observer =>
      observer.update(this.name, this.#stock)
    );
  }

  // ===============================
  // METHODS
  // ===============================

  calculateShipping() {
    // Default shipping - akan di-override oleh subclass
    return 10000;
  }

  isAvailable() {
    return this.#stock > 0;
  }

  getInfo() {
    return {
      id: this.id,
      name: this.name,
      price: this.#price,
      stock: this.#stock,
      category: this.category,
      available: this.isAvailable(),
      shipping: this.calculateShipping()
    };
  }

  toString() {
    return `[${this.category}] ${this.name} - Rp${this.#price.toLocaleString('id-ID')} (Stok: ${this.#stock})`;
  }
}

export default Product;