class Logger {
  constructor() {
    this.logs = [];
  }

  update(productName, newStock) {
    const log = {
      timestamp: new Date().toLocaleString('id-ID'),
      productName,
      newStock,
      status: newStock === 0 ? 'HABIS' : newStock <= 5 ? 'KRITIS' : 'NORMAL'
    };
    this.logs.push(log);
    console.log(`📋 [Logger] ${log.timestamp} | ${productName} | Stok: ${newStock} | Status: ${log.status}`);
  }

  getLogs() {
    return this.logs;
  }

  printAllLogs() {
    console.log('\n📋 ===== SEMUA LOG =====');
    this.logs.forEach((log, i) => {
      console.log(`  ${i + 1}. [${log.timestamp}] ${log.productName} → ${log.newStock} (${log.status})`);
    });
    console.log('========================\n');
  }
}

export default Logger;