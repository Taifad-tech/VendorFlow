/**
 * seed_full.js
 * Seeder to create:
 *  - 1 vendor + vendorDetails
 *  - 1 category + 5 products
 *  - 3 suppliers
 *  - SupplierProduct links
 *  - 12 months of inventory flow (weekly POs and SOs)
 *  - InventoryLots, StockMovements (receive/sale), DailyStockSnapshot entries
 *
 * Usage:
 *   node seed_full.js
 *
 * Notes:
 *  - Make sure your app is stopped while running this to avoid model overwrite issues.
 *  - Adjust MONGO_URI if necessary.
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGO_URI = "mongodb+srv://rafay:rafay@cluster0.6tfdwol.mongodb.net/VendorForcasting?retryWrites=true&w=majority&appName=Cluster0";
// const MONGO_URI = process.env.MONGOOSE_URI || 'mongodb://127.0.0.1:27017/inventory_dev';
const VENDOR_EMAIL = 'vendor@yopmail.com';
const VENDOR_PASS = 'Password123!';

async function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function upsertDailySnapshotModel({ vendorId, productId, date, deltaReceived = 0, deltaSold = 0, deltaAdjust = 0 }) {
  // normalizes date to day and increments values
  const DailyStockSnapshot = require('./src/models/DailyStockSnapshot');
  const day = new Date(date);
  day.setHours(0, 0, 0, 0);

  // get previous closing to set opening if inserting first time
  const prev = await DailyStockSnapshot.findOne({ vendorId, productId, date: { $lt: day } }).sort({ date: -1 });
  const openingQty = prev?.closingQty ?? 0;

  const doc = await DailyStockSnapshot.findOneAndUpdate(
    { vendorId, productId, date: day },
    {
      $setOnInsert: { openingQty },
      $inc: { receivedQty: deltaReceived, soldQty: deltaSold, adjustmentsQty: deltaAdjust }
    },
    { upsert: true, new: true }
  );

  // recompute closing
  doc.closingQty = (doc.openingQty || 0) + (doc.receivedQty || 0) + (doc.adjustmentsQty || 0) - (doc.soldQty || 0);
  await doc.save();
  return doc;
}

async function fifoAllocateLots({ vendorId, productId, qtyNeeded }) {
  const InventoryLot = require('./src/models//InventoryLot');
  if (qtyNeeded <= 0) return [];
  const lots = await InventoryLot.find({ vendorId, productId, remainingQty: { $gt: 0 } }).sort({ receivedAt: 1, _id: 1 });
  const allocations = [];
  let remaining = qtyNeeded;
  for (const lot of lots) {
    if (remaining <= 0) break;
    const take = Math.min(remaining, lot.remainingQty);
    if (take > 0) {
      allocations.push({ lotId: lot._id, qty: take, lot });
      remaining -= take;
    }
  }
  // remaining may be > 0 (partial allocation) — we'll allow partial shipments
  return allocations;
}

async function createReceive({ vendorId, productId, purchaseOrderId, supplierId, qty, unitCost, receivedAt }) {
  const InventoryLot = require('./src/models/InventoryLot');
  const StockMovement = require('./src/models/StockMovement');

  const lot = await InventoryLot.create({
    vendorId,
    productId,
    purchaseOrderId,
    supplierId,
    lotNumber: `LOT-${productId.toString().slice(-6)}-${Date.now().toString().slice(-5)}`,
    receivedQty: qty,
    remainingQty: qty,
    purchasePricePerUnit: unitCost,
    currency: 'USD',
    receivedAt
  });

  await StockMovement.create({
    vendorId,
    productId,
    lotId: lot._id,
    type: 'receive',
    qty,
    reference: purchaseOrderId,
    referenceType: 'PurchaseOrder',
    unitCost,
    createdBy: vendorId,
    note: 'seed receive'
  });

  await upsertDailySnapshotModel({ vendorId, productId, date: receivedAt, deltaReceived: qty });
  return lot;
}

async function createSaleShipment({ vendorId, productId, salesOrderId, qty, shippedAt }) {
  const StockMovement = require('./src/models/StockMovement');
  const InventoryLot = require('./src/models/InventoryLot');

  const allocations = await fifoAllocateLots({ vendorId, productId, qtyNeeded: qty });
  let totalShipped = 0;
  const allocatedLots = [];

  for (const a of allocations) {
    const take = a.qty;
    // decrement lot remainingQty
    const lot = await InventoryLot.findOne({ _id: a.lotId, vendorId });
    if (!lot) continue;
    lot.remainingQty -= take;
    if (lot.remainingQty < 0) lot.remainingQty = 0;
    await lot.save();

    await StockMovement.create({
      vendorId,
      productId,
      lotId: lot._id,
      type: 'sale',
      qty: take,
      reference: salesOrderId,
      referenceType: 'SalesOrder',
      unitCost: lot.purchasePricePerUnit ?? 0,
      createdBy: vendorId,
      note: 'seed sale'
    });

    allocatedLots.push({ lotId: lot._id, qty: take });
    totalShipped += take;
  }

  // if we couldn't fully allocate, totalShipped < qty. That's okay — we record partial shipment.
  await upsertDailySnapshotModel({ vendorId, productId, date: shippedAt, deltaSold: totalShipped });

  return { allocatedLots, shippedQty: totalShipped };
}

async function main() {
  console.log('Connecting to', MONGO_URI);
  await mongoose.connect(MONGO_URI, {});

  // load models
  const User = require('./src/models/User');
  const VendorDetails = require('./src/models/VendorDetails');
  const Product = require('./src/models/Product');
  const Supplier = require('./src/models/Supplier');
  const PurchaseOrder = require('./src/models/PurchaseOrder');
  const InventoryLot = require('./src/models/InventoryLot');
  const StockMovement = require('./src/models/StockMovement');
  const SalesOrder = require('./src/models/SalesOrder');
  const DailyStockSnapshot = require('./src/models/DailyStockSnapshot');
  const Category = require('./src/models/Category');

  // SupplierProduct model fallback
  let SupplierProduct;
  try { SupplierProduct = require('./src/models/SupplierProduct'); }
  catch (e) {
    const { Schema } = mongoose;
    const SupplierProductSchema = new Schema({
      vendorId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
      supplierId: { type: Schema.Types.ObjectId, ref: 'Supplier', required: true, index: true },
      productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true, index: true },
      purchasePrice: Number,
      leadTimeDays: Number,
      reorderPoint: Number,
      minOrderQty: Number
    }, { timestamps: true });
    SupplierProduct = mongoose.models.SupplierProduct || mongoose.model('SupplierProduct', SupplierProductSchema);
  }

  // wipe existing data for a clean seed
  // console.log('Clearing collections...');
  // await Promise.all([
  //   User.deleteMany({}),
  //   VendorDetails.deleteMany({}),
  //   Product.deleteMany({}),
  //   Supplier.deleteMany({}),
  //   SupplierProduct.deleteMany({}),
  //   PurchaseOrder.deleteMany({}),
  //   InventoryLot.deleteMany({}),
  //   StockMovement.deleteMany({}),
  //   SalesOrder.deleteMany({}),
  //   DailyStockSnapshot.deleteMany({}),
  //   Category.deleteMany({})
  // ]);

  // create vendor
  const passHash = await bcrypt.hash(VENDOR_PASS, 10);
  const vendor = await User.create({
    email: VENDOR_EMAIL,
    phone: '+10000000000',
    passwordHash: passHash,
    name: 'Seed Vendor Inc',
    jobTitle: 'Procurement Manager',
    isOnBoardingComplete: true,
    role: 'vendor',
    verified: true,
    active: true
  });

  // vendor details (no doc file)
  await VendorDetails.create({
    vendorId: vendor._id,
    companyName: 'Seed Vendor Co',
    companyAddress: '100 Seed Lane',
    companyContact: 'Procurement Team',
    taxId: 'TAX-12345',
    website: 'https://seed.example',
    accessPermissions: ['purchase-order:read', 'salse-order:read', 'inventory:read'],
    approved: true
  });

  // category + products
  const cat = await Category.create({ name: 'General Supplies', vendorId: vendor._id, createdBy: vendor._id });

  const products = [];
  const prodSpecs = [
    { sku: 'SEED-100', name: 'Widget A', sell: 150, buy: 60 },
    { sku: 'SEED-101', name: 'Widget B', sell: 200, buy: 80 },
    { sku: 'SEED-102', name: 'Gadget C', sell: 90, buy: 30 },
    { sku: 'SEED-103', name: 'Component D', sell: 40, buy: 15 },
    { sku: 'SEED-104', name: 'Accessory E', sell: 25, buy: 8 }
  ];
  for (const s of prodSpecs) {
    const p = await Product.create({
      sku: s.sku,
      name: s.name,
      description: `Seeded product ${s.name}`,
      categoryId: cat._id,
      vendorId: vendor._id,
      defaultSellPrice: s.sell,
      defaultPurchasePrice: s.buy,
      unit: 'pcs',
      active: true
    });
    products.push(p);
  }

  // suppliers (3)
  const suppliers = [];
  for (let i = 1; i <= 3; i++) {
    const sup = await Supplier.create({
      name: `Seed Supplier ${i}`,
      phone: `+1000000000${i}`,
      email: `supplier${i}@seed.example`,
      address: `${i} Supplier St`,
      vendorId: vendor._id,
      active: true
    });
    suppliers.push(sup);
  }

  // create SupplierProduct relationships: each supplier provides a subset; ensure every product has at least one supplier
  const supplierProductDocs = [];
  for (const p of products) {
    // assign 1-3 suppliers randomly
    const count = Math.random() < 0.3 ? 1 : Math.random() < 0.6 ? 2 : 3;
    const shuffled = suppliers.slice().sort(() => Math.random() - 0.5);
    const chosen = shuffled.slice(0, count);
    for (const s of chosen) {
      const sp = await SupplierProduct.create({
        vendorId: vendor._id,
        supplierId: s._id,
        productId: p._id,
        purchasePrice: Math.round((p.defaultPurchasePrice * (0.9 + Math.random() * 0.3)) * 100) / 100,
        leadTimeDays: 3 + Math.floor(Math.random() * 21), // between 3 and 23 days
        reorderPoint: 10 + Math.floor(Math.random() * 40),
        minOrderQty: 10 + Math.floor(Math.random() * 50)
      });
      supplierProductDocs.push(sp);
    }
  }

  // baseline initial stock: create 1 initial PO & receive per product so we have stock for sales to consume
  for (const p of products) {
    const spChoices = supplierProductDocs.filter(sp => sp.productId.toString() === p._id.toString());
    const sp = spChoices[Math.floor(Math.random() * spChoices.length)];
    const qty = 200 + Math.floor(Math.random() * 200);
    const unitPrice = sp.purchasePrice;
    const placedAt = new Date();
    placedAt.setMonth(placedAt.getMonth() - 13); // earlier than year start
    const po = await PurchaseOrder.create({
      vendorId: vendor._id,
      supplierId: sp.supplierId,
      orderNumber: `PO-INIT-${p.sku}`,
      status: 'received',
      placedAt,
      receivedAt: placedAt,
      items: [{ productId: p._id, sku: p.sku, name: p.name, qty, unitPrice, receivedQty: qty }],
      totalAmount: qty * unitPrice
    });

    await createReceive({
      vendorId: vendor._id,
      productId: p._id,
      purchaseOrderId: po._id,
      supplierId: sp.supplierId,
      qty,
      unitCost: unitPrice,
      receivedAt: placedAt
    });
  }

  // MAIN SIMULATION: past 12 months weekly POs and SOs
  const today = new Date();
  const start = new Date(today);
  start.setMonth(start.getMonth() - 12);
  start.setHours(0, 0, 0, 0);

  let poCounter = 0, soCounter = 0;
  let cursor = new Date(start);

  while (cursor <= today) {
    // create 1-3 POs this week
    const poThisWeek = 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < poThisWeek; i++) {
      // pick 1-3 item(s)
      const numItems = 1 + Math.floor(Math.random() * 3);
      const items = [];
      for (let j = 0; j < numItems; j++) {
        const p = products[Math.floor(Math.random() * products.length)];
        // pick a supplier for this product via SupplierProduct
        const spChoices = supplierProductDocs.filter(sp => sp.productId.toString() === p._id.toString());
        const sp = spChoices[Math.floor(Math.random() * spChoices.length)];
        const qty = 20 + Math.floor(Math.random() * 200);
        const unitPrice = sp.purchasePrice;
        items.push({ productId: p._id, sku: p.sku, name: p.name, qty, unitPrice, receivedQty: qty });
      }
      const placedAt = new Date(cursor.getTime() + (Math.floor(Math.random() * 7) * 24 * 3600 * 1000));
      const supplierForPO = suppliers[Math.floor(Math.random() * suppliers.length)];
      const po = await PurchaseOrder.create({
        vendorId: vendor._id,
        supplierId: supplierForPO._id,
        orderNumber: `PO-${Date.now()}-${poCounter++}`,
        status: 'received',
        placedAt,
        receivedAt: placedAt,
        items,
        totalAmount: items.reduce((s, it) => s + it.qty * it.unitPrice, 0)
      });

      // create receives and lots for each PO item (simulate that PO fully received)
      for (const it of items) {
        await createReceive({
          vendorId: vendor._id,
          productId: it.productId,
          purchaseOrderId: po._id,
          supplierId: supplierForPO._id,
          qty: it.qty,
          unitCost: it.unitPrice,
          receivedAt: placedAt
        });
      }
    }

    // create 2-6 sales orders this week
    const soThisWeek = 2 + Math.floor(Math.random() * 5);
    for (let sI = 0; sI < soThisWeek; sI++) {
      const numItems = 1 + Math.floor(Math.random() * 3);
      const soItems = [];
      for (let j = 0; j < numItems; j++) {
        const p = products[Math.floor(Math.random() * products.length)];
        const qty = 1 + Math.floor(Math.random() * 20);
        soItems.push({ productId: p._id, sku: p.sku, name: p.name, qty, unitPrice: p.defaultSellPrice });
      }
      const soldAt = new Date(cursor.getTime() + (Math.floor(Math.random() * 7) * 24 * 3600 * 1000));
      const so = await SalesOrder.create({
        vendorId: vendor._id,
        orderNumber: `SO-${Date.now()}-${soCounter++}`,
        status: 'completed',
        soldAt,
        items: soItems,
        totalAmount: soItems.reduce((s, it) => s + it.qty * it.unitPrice, 0),
        customer: { name: 'Retail Customer', email: 'cust@seed.test' }
      });

      // allocate & create stock movements; also update SO.items[].allocatedLots
      const updatedItems = [];
      for (const it of soItems) {
        const alloc = await createSaleShipment({
          vendorId: vendor._id,
          productId: it.productId,
          salesOrderId: so._id,
          qty: it.qty,
          shippedAt: soldAt
        });
        updatedItems.push({
          ...it,
          allocatedLots: alloc.allocatedLots.map(a => ({ lotId: a.lotId, qty: a.qty }))
        });
      }
      // update SO with allocated lots info
      await SalesOrder.findByIdAndUpdate(so._id, { $set: { items: updatedItems } }, { new: true });
    }

    // move cursor one week ahead
    cursor.setDate(cursor.getDate() + 7);
  }

  // create a few partial/draft/cancelled POs & SOs for realism
  const p = products[0];
  const supp = suppliers[0];
  const partialPO = await PurchaseOrder.create({
    vendorId: vendor._id,
    supplierId: supp._id,
    orderNumber: `PO-PARTIAL-${Date.now()}`,
    status: 'partially_received',
    placedAt: new Date(),
    items: [{ productId: p._id, sku: p.sku, name: p.name, qty: 120, unitPrice: p.defaultPurchasePrice, receivedQty: 50 }],
    totalAmount: 120 * p.defaultPurchasePrice
  });
  // create received lot for the 50
  await createReceive({
    vendorId: vendor._id,
    productId: p._id,
    purchaseOrderId: partialPO._id,
    supplierId: supp._id,
    qty: 50,
    unitCost: p.defaultPurchasePrice,
    receivedAt: new Date()
  });

  await PurchaseOrder.create({
    vendorId: vendor._id,
    supplierId: supp._id,
    orderNumber: `PO-DRAFT-${Date.now()}`,
    status: 'draft',
    items: [{ productId: p._id, sku: p.sku, name: p.name, qty: 60, unitPrice: p.defaultPurchasePrice }],
    totalAmount: 60 * p.defaultPurchasePrice
  });

  await SalesOrder.create({
    vendorId: vendor._id,
    orderNumber: `SO-DRAFT-${Date.now()}`,
    status: 'draft',
    items: [{ productId: p._id, sku: p.sku, name: p.name, qty: 10, unitPrice: p.defaultSellPrice }],
    totalAmount: 10 * p.defaultSellPrice
  });

  // Ensure ALL days in the past 12 months have a DailyStockSnapshot entry per product (fill gaps)
  const days = [];
  const endDay = new Date(); endDay.setHours(0, 0, 0, 0);
  const startDay = new Date(); startDay.setMonth(startDay.getMonth() - 12); startDay.setHours(0, 0, 0, 0);
  for (let d = new Date(startDay); d <= endDay; d.setDate(d.getDate() + 1)) days.push(new Date(d));

  for (const prod of products) {
    let lastClosing = 0;
    const last = await DailyStockSnapshot.findOne({ vendorId: vendor._id, productId: prod._id }).sort({ date: -1 });
    lastClosing = last?.closingQty ?? 0;
    for (const day of days) {
      const exists = await DailyStockSnapshot.findOne({ vendorId: vendor._id, productId: prod._id, date: day });
      if (!exists) {
        await DailyStockSnapshot.create({
          vendorId: vendor._id,
          productId: prod._id,
          date: day,
          openingQty: lastClosing,
          receivedQty: 0,
          soldQty: 0,
          adjustmentsQty: 0,
          closingQty: lastClosing
        });
      } else {
        lastClosing = exists.closingQty;
      }
    }
  }

  // final counts
  const counts = {
    users: await User.countDocuments({}),
    vendorDetails: await VendorDetails.countDocuments({ vendorId: vendor._id }),
    categories: await Category.countDocuments({ vendorId: vendor._id }),
    products: await Product.countDocuments({ vendorId: vendor._id }),
    suppliers: await Supplier.countDocuments({ vendorId: vendor._id }),
    supplierProducts: await SupplierProduct.countDocuments({ vendorId: vendor._id }),
    purchaseOrders: await PurchaseOrder.countDocuments({ vendorId: vendor._id }),
    salesOrders: await SalesOrder.countDocuments({ vendorId: vendor._id }),
    inventoryLots: await InventoryLot.countDocuments({ vendorId: vendor._id }),
    stockMovements: await StockMovement.countDocuments({ vendorId: vendor._id }),
    dailySnapshots: await DailyStockSnapshot.countDocuments({ vendorId: vendor._id })
  };

  console.log('Seeding complete. Summary:');
  console.log(JSON.stringify(counts, null, 2));

  await mongoose.disconnect();
  console.log('Disconnected. Done.');
}

main().catch(err => {
  console.error('Seeder error:', err);
  mongoose.disconnect();
  process.exit(1);
});
