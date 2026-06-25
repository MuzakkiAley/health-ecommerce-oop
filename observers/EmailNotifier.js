class EmailNotifier {
  update(productName, newStock) {
    console.log(`📧 [Email] Stok "${productName}" diperbarui menjadi ${newStock}`);
    if (newStock === 0) {
      console.log(`📧 [Email] ⚠️  PERINGATAN: "${productName}" habis! Segera restock.`);
    } else if (newStock <= 5) {
      console.log(`📧 [Email] ⚠️  PERINGATAN: Stok "${productName}" hampir habis (${newStock} tersisa)!`);
    }
  }
}

export default EmailNotifier;