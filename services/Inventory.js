class Inventory {
  // Singleton instance
  static #instance = null;
  #products;

  constructor() {
    if (Inventory.#instance) {
      return Inventory.#instance;
    }
    this.#products = [];
    Inventory.#instance = this;
  }

  static getInstance() {
    if (!Inventory.#instance) {
      new Inventory();
    }
    return Inventory.#instance;
  }

  // ===============================
  // METHODS
  // ===============================

  addProduct(product) {
    const exists = this.#products.find(p => p.id === product.id);
    if (exists) {
      throw new Error(`Produk dengan id ${product.id} sudah ada di inventory.`);
    }
    this.#products.push(product);
    console.log(`✅ [Inventory] "${product.name}" berhasil ditambahkan.`);
  }

  getAllProducts() {
    return this.#products.map(p => p.getInfo());
  }

  getProductsByCategory(category) {
    return this.#products
      .filter(p => p.category === category.toLowerCase())
      .map(p => p.getInfo());
  }

  getProductById(id) {
    const product = this.#products.find(p => p.id === id);
    if (!product) throw new Error(`Produk dengan id ${id} tidak ditemukan.`);
    return product;
  }

  getTotalValue() {
    return this.#products.reduce((total, p) => {
      return total + (p.price * p.stock);
    }, 0);
  }

  printSummary() {
    console.log('\n📦 ===== INVENTORY SUMMARY =====');
    console.log(`Total produk: ${this.#products.length}`);
    this.#products.forEach(p => console.log(`  • ${p.toString()}`));
    console.log(`Total nilai inventory: Rp${this.getTotalValue().toLocaleString('id-ID')}`);
    console.log('================================\n');
  }
}

export default Inventory;