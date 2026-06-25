class OrderService {
  processOrder(inventory, productId, quantity) {
    // Step 1: Ambil produk dari inventory
    const product = inventory.getProductById(productId);

    // Step 2: Cek ketersediaan stok
    if (!product.isAvailable()) {
      return {
        success: false,
        message: `Produk "${product.name}" habis.`
      };
    }

    if (product.stock < quantity) {
      return {
        success: false,
        message: `Stok tidak cukup. Tersedia: ${product.stock}, diminta: ${quantity}.`
      };
    }

    // Step 3: Hitung biaya
    const subtotal = product.price * quantity;
    const shipping = product.calculateShipping();
    const total = subtotal + shipping;

    // Step 4: Kurangi stok (ini akan trigger observer)
    product.stock = product.stock - quantity;

    // Step 5: Return hasil order
    return {
      success: true,
      order: {
        product: product.name,
        category: product.category,
        quantity,
        pricePerUnit: product.price,
        subtotal,
        shipping,
        total,
        remainingStock: product.stock,
        orderedAt: new Date()
      }
    };
  }

  printOrderResult(result) {
    if (!result.success) {
      console.log(`❌ [Order] Gagal: ${result.message}`);
      return;
    }

    const o = result.order;
    console.log('\n🧾 ===== ORDER BERHASIL =====');
    console.log(`  Produk      : ${o.product}`);
    console.log(`  Kategori    : ${o.category}`);
    console.log(`  Jumlah      : ${o.quantity} pcs`);
    console.log(`  Harga/pcs   : Rp${o.pricePerUnit.toLocaleString('id-ID')}`);
    console.log(`  Subtotal    : Rp${o.subtotal.toLocaleString('id-ID')}`);
    console.log(`  Ongkir      : Rp${o.shipping.toLocaleString('id-ID')}`);
    console.log(`  TOTAL       : Rp${o.total.toLocaleString('id-ID')}`);
    console.log(`  Sisa stok   : ${o.remainingStock}`);
    console.log(`  Waktu order : ${o.orderedAt.toLocaleString('id-ID')}`);
    console.log('============================\n');
  }
}

export default OrderService;