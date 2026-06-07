const express = require('express');
const router = express.Router();
const Ticket = require('../models/Ticket'); // Importing your schema

// 1. CREATE A TICKET (POST /api/tickets)
router.post('/', async (req, res) => {
  try {
    const { customer_name, customer_email, subject, description } = req.body;

    // Auto-generate a unique ticket ID (e.g., TKT-169842...)
    const generatedTicketId = 'TKT-' + Date.now().toString().slice(-6);

    const newTicket = new Ticket({
      ticket_id: generatedTicketId,
      customer_name,
      customer_email,
      subject,
      description
    });

    const savedTicket = await newTicket.save();
    res.status(201).json({ ticket_id: savedTicket.ticket_id, created_at: savedTicket.created_at });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create ticket', details: error.message });
  }
});

// 2. GET ALL TICKETS (GET /api/tickets)
router.get('/', async (req, res) => {
  try {
    const tickets = await Ticket.find().sort({ created_at: -1 }); // Newest first
    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tickets' });
  }
});

// 3. GET A SPECIFIC TICKET (GET /api/tickets/:ticket_id)
router.get('/:ticket_id', async (req, res) => {
  try {
    const ticket = await Ticket.findOne({ ticket_id: req.params.ticket_id });
    if (!ticket) return res.status(404).json({ error: 'Ticket not found' });
    
    res.status(200).json(ticket);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch ticket' });
  }
});

// 4. UPDATE TICKET STATUS (PUT /api/tickets/:ticket_id)
router.put('/:ticket_id', async (req, res) => {
  try {
    const { status } = req.body;
    
    const updatedTicket = await Ticket.findOneAndUpdate(
      { ticket_id: req.params.ticket_id },
      { status: status },
      { new: true } // Returns the updated document
    );

    if (!updatedTicket) return res.status(404).json({ error: 'Ticket not found' });

    res.status(200).json(updatedTicket);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update ticket' });
  }
});

module.exports = router;