import mongoose from 'mongoose';

const pharmacyInventorySchema = new mongoose.Schema(
  {
    sku_code: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    // Foreign Key
    pharmacy_ref: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    pharmacy_name: { type: String, default: 'মডেল ফার্মেসি' },
    brand: { type: String, required: true, trim: true },
    generic_name: { type: String, default: '' },
    category: { type: String, default: 'Tablet' },
    batch_no: { type: String, default: '' },
    expiry_date: { type: String, default: '' },
    unit_price: { type: Number, default: 0 },
    quantity: { type: Number, default: 0 },
    min_stock: { type: Number, default: 20 },
    status: {
      type: String,
      enum: ['IN_STOCK', 'LOW_STOCK', 'OUT_OF_STOCK'],
      default: 'IN_STOCK',
      index: true,
    },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    collection: 'pharmacy_inventory',
  }
);

export default mongoose.model('PharmacyInventory', pharmacyInventorySchema);
