import Vitamin from '../models/Vitamin.js';
import Supplement from '../models/Supplement.js';
import MedicalEquipment from '../models/MedicalEquipment.js';

class ProductFactory {
  static #idCounter = 1;

  static createProduct(type, data) {
    const id = ProductFactory.#idCounter++;

    switch (type.toLowerCase()) {
      case 'vitamin':
        if (!data.expiryDate || !data.dosage) {
          throw new Error('Vitamin butuh expiryDate dan dosage.');
        }
        return new Vitamin(
          id,
          data.name,
          data.price,
          data.stock,
          data.expiryDate,
          data.dosage
        );

      case 'supplement':
        if (!data.expiryDate || !data.ingredients) {
          throw new Error('Supplement butuh expiryDate dan ingredients.');
        }
        return new Supplement(
          id,
          data.name,
          data.price,
          data.stock,
          data.expiryDate,
          data.ingredients
        );

      case 'medical_equipment':
        if (!data.warrantyMonths || !data.brand) {
          throw new Error('MedicalEquipment butuh warrantyMonths dan brand.');
        }
        return new MedicalEquipment(
          id,
          data.name,
          data.price,
          data.stock,
          data.warrantyMonths,
          data.brand
        );

      default:
        throw new Error(`Tipe produk tidak dikenal: "${type}". Gunakan: vitamin, supplement, medical_equipment`);
    }
  }
}

export default ProductFactory;