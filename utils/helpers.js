// Format angka ke Rupiah
export function formatRupiah(amount) {
  return `Rp${amount.toLocaleString('id-ID')}`;
}

// Cek apakah tanggal sudah expired
export function isExpired(dateString) {
  return new Date(dateString) < new Date();
}

// Hitung diskon
export function calculateDiscount(price, discountPercent) {
  if (discountPercent < 0 || discountPercent > 100) {
    throw new Error('Diskon harus antara 0 dan 100.');
  }
  return price * (1 - discountPercent / 100);
}

// Generate summary tabel produk
export function printProductTable(products) {
  console.log('\n' + '='.repeat(70));
  console.log(' ID  | Nama                      | Harga        | Stok | Kategori');
  console.log('='.repeat(70));
  products.forEach(p => {
    const id = String(p.id).padEnd(4);
    const name = p.name.substring(0, 25).padEnd(25);
    const price = formatRupiah(p.price).padEnd(12);
    const stock = String(p.stock).padEnd(4);
    console.log(` ${id}| ${name} | ${price} | ${stock} | ${p.category}`);
  });
  console.log('='.repeat(70) + '\n');
}