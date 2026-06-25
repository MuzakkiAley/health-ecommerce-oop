import ProductFactory from './services/ProductFactory.js';
import Inventory from './services/Inventory.js';
import OrderService from './services/OrderService.js';
import EmailNotifier from './observers/EmailNotifier.js';
import SMSNotifier from './observers/SMSNotifier.js';
import Logger from './observers/Logger.js';
import { formatRupiah, printProductTable } from './utils/helpers.js';

console.log('🚀 ============================================');
console.log('   PRODUCT MANAGEMENT SYSTEM - HEALTH E-COMMERCE');
console.log('============================================\n');

// ===============================
// STEP 1: Buat produk via Factory
// ===============================
console.log('📦 STEP 1: Membuat produk via ProductFactory...\n');

const vitaminC = ProductFactory.createProduct('vitamin', {
  name: 'Vitamin C 1000mg',
  price: 85000,
  stock: 50,
  expiryDate: '2026-12-31',
  dosage: '1 tablet/hari'
});

const vitaminD = ProductFactory.createProduct('vitamin', {
  name: 'Vitamin D3 5000IU',
  price: 95000,
  stock: 30,
  expiryDate: '2027-06-30',
  dosage: '1 kapsul/hari'
});

const omega3 = ProductFactory.createProduct('supplement', {
  name: 'Omega-3 Fish Oil',
  price: 120000,
  stock: 25,
  expiryDate: '2027-03-31',
  ingredients: ['Fish Oil', 'Vitamin E', 'Gelatin']
});

const zincSupp = ProductFactory.createProduct('supplement', {
  name: 'Zinc + Vitamin C',
  price: 65000,
  stock: 4, // stok kritis!
  expiryDate: '2026-09-30',
  ingredients: ['Zinc Gluconate', 'Vitamin C', 'Magnesium']
});

const tensimeter = ProductFactory.createProduct('medical_equipment', {
  name: 'Tensimeter Digital',
  price: 350000,
  stock: 15,
  warrantyMonths: 12,
  brand: 'OMRON'
});

const oximeter = ProductFactory.createProduct('medical_equipment', {
  name: 'Pulse Oximeter',
  price: 180000,
  stock: 0, // habis!
  warrantyMonths: 6,
  brand: 'Beurer'
});

console.log('✅ Semua produk berhasil dibuat!\n');

// ===============================
// STEP 2: Setup Observers
// ===============================
console.log('👀 STEP 2: Setup Observers...\n');

const emailNotifier = new EmailNotifier();
const smsNotifier = new SMSNotifier();
const logger = new Logger();

// Subscribe observer ke produk tertentu
vitaminC.subscribe(emailNotifier);
vitaminC.subscribe(logger);

zincSupp.subscribe(emailNotifier);
zincSupp.subscribe(smsNotifier);
zincSupp.subscribe(logger);

tensimeter.subscribe(logger);

console.log('✅ Observers berhasil di-subscribe!\n');

// ===============================
// STEP 3: Tambahkan ke Inventory
// ===============================
console.log('🏪 STEP 3: Menambahkan produk ke Inventory...\n');

const inventory = Inventory.getInstance();

inventory.addProduct(vitaminC);
inventory.addProduct(vitaminD);
inventory.addProduct(omega3);
inventory.addProduct(zincSupp);
inventory.addProduct(tensimeter);
inventory.addProduct(oximeter);

// Cek Singleton - instance harus sama
const inventory2 = Inventory.getInstance();
console.log(`\n🔒 Singleton check - inventory === inventory2: ${inventory === inventory2}`);

// ===============================
// STEP 4: Tampilkan Inventory
// ===============================
console.log('\n📊 STEP 4: Tampilan Inventory...');
inventory.printSummary();
printProductTable(inventory.getAllProducts());

// ===============================
// STEP 5: Filter by Category
// ===============================
console.log('🔍 STEP 5: Filter produk by kategori...\n');
const vitamins = inventory.getProductsByCategory('vitamin');
console.log(`Produk kategori "vitamin" (${vitamins.length} item):`);
vitamins.forEach(v => console.log(`  • ${v.name} - ${formatRupiah(v.price)}`));

const medEquip = inventory.getProductsByCategory('medical_equipment');
console.log(`\nProduk kategori "medical_equipment" (${medEquip.length} item):`);
medEquip.forEach(m => console.log(`  • ${m.name} - ${formatRupiah(m.price)}`));

// ===============================
// STEP 6: Proses Order
// ===============================
console.log('\n🛒 STEP 6: Proses Order...');

const orderService = new OrderService();

// Order 1: Normal - Vitamin C (akan trigger observer)
console.log('\n--- Order 1: Vitamin C 5 pcs ---');
const order1 = orderService.processOrder(inventory, 1, 5);
orderService.printOrderResult(order1);

// Order 2: Stok kritis - Zinc (akan trigger observer warning)
console.log('--- Order 2: Zinc 3 pcs (stok kritis) ---');
const order2 = orderService.processOrder(inventory, 4, 3);
orderService.printOrderResult(order2);

// Order 3: Produk habis - Oximeter
console.log('--- Order 3: Oximeter (stok habis) ---');
const order3 = orderService.processOrder(inventory, 6, 1);
orderService.printOrderResult(order3);

// Order 4: Stok tidak cukup
console.log('--- Order 4: Tensimeter 100 pcs (stok tidak cukup) ---');
const order4 = orderService.processOrder(inventory, 5, 100);
orderService.printOrderResult(order4);

// ===============================
// STEP 7: Cek Polymorphism
// ===============================
console.log('\n🔄 STEP 7: Polymorphism - calculateShipping()...\n');
const allProducts = [vitaminC, vitaminD, omega3, zincSupp, tensimeter, oximeter];
allProducts.forEach(p => {
  console.log(`  ${p.name.padEnd(25)} → Ongkir: ${formatRupiah(p.calculateShipping())}`);
});

// ===============================
// STEP 8: Logger Summary
// ===============================
console.log('\n📋 STEP 8: Logger Summary...');
logger.printAllLogs();

// ===============================
// STEP 9: Total Inventory Value
// ===============================
console.log(`💰 Total Nilai Inventory: ${formatRupiah(inventory.getTotalValue())}`);
console.log('\n✅ ============================================');
console.log('   SEMUA SISTEM BERJALAN DENGAN BAIK!');
console.log('============================================');