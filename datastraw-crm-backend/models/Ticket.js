const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  ticket_id: { 
    type: String, 
    required: true, 
    unique: true 
  }, // e.g., TKT-171829
  customer_name: { type: String, required: true },
  customer_email: { type: String, required: true },
  subject: { type: String, required: true },
  description: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['Open', 'In Progress', 'Closed'], 
    default: 'Open' 
  }
}, { 
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } 
});

module.exports = mongoose.model('Ticket', ticketSchema);