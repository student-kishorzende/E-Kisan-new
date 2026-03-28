// const mongoose = require('mongoose');

// const orderSchema = new mongoose.Schema({
//   orderId:      { type: String, required: true, unique: true },
//   customerEmail:{ type: String, required: true },
//   customerName: { type: String, default: '' },
//   farmerEmail:  { type: String, default: '' },
//   farmerName:   { type: String, default: '' },
//   product:      { type: String, required: true },
//   qty:          { type: Number, default: 1 },
//   amount:       { type: String, required: true },

//   status:       { type: String, enum: ['Pending','Processing','Shipped','Delivered','Cancelled'], default: 'Processing' },
//   upiRef:       { type: String, default: '' },
//   date:         { type: String, default: () => new Date().toISOString().slice(0,10) },
// }, { timestamps: true });

// module.exports = mongoose.model('Order', orderSchema);
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  orderId:      { type: String, required: true, unique: true },
  customerEmail:{ type: String, required: true },
  customerName: { type: String, default: '' },
  farmerEmail:  { type: String, default: '' },
  farmerName:   { type: String, default: '' },
  product:      { type: String, required: true },
  qty:          { type: Number, default: 1 },
  amount:       { type: Number, required: true }, // ✅ FIXED

  status:       { 
    type: String, 
    enum: ['Pending','Processing','Shipped','Delivered','Cancelled'], 
    default: 'Processing' 
  },
  upiRef:       { type: String, default: '' },
  date:         { type: String, default: () => new Date().toISOString().slice(0,10) },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);