class SMSNotifier {
  update(productName, newStock) {
    console.log(`📱 [SMS] Stok ${productName}: ${newStock} unit`);
    if (newStock <= 5) {
      console.log(`📱 [SMS] ALERT: Stok ${productName} kritis! Sisa ${newStock}.`);
    }
  }
}

export default SMSNotifier;