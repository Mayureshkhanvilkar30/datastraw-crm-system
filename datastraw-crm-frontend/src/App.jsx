import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [tickets, setTickets] = useState([]);
  const [formData, setFormData] = useState({ customer_name: '', customer_email: '', subject: '', description: '' });

  // Fetch Tickets
  const fetchTickets = () => {
    axios.get('http://localhost:5000/api/tickets')
      .then(res => setTickets(res.data))
      .catch(err => console.error("Error fetching:", err));
  };

  useEffect(() => { fetchTickets(); }, []);

  // Submit Ticket
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/tickets', formData);
      setFormData({ customer_name: '', customer_email: '', subject: '', description: '' });
      fetchTickets();
    } catch (err) { alert('Error creating ticket'); }
  };

  // Close Ticket (Requirement #5)
  const handleClose = async (ticket_id) => {
    try {
      await axios.put(`http://localhost:5000/api/tickets/${ticket_id}`, { status: 'Closed' });
      fetchTickets();
    } catch (err) { alert('Error closing ticket'); }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Support CRM Dashboard</h1>
      
      {/* Creation Form */}
      <form onSubmit={handleSubmit} className="mb-10 p-6 bg-white shadow-lg rounded-lg border">
        <h2 className="text-xl font-semibold mb-4">Create New Ticket</h2>
        <input className="w-full p-2 mb-2 border rounded" placeholder="Name" value={formData.customer_name} onChange={e => setFormData({...formData, customer_name: e.target.value})} required />
        <input className="w-full p-2 mb-2 border rounded" placeholder="Email" value={formData.customer_email} onChange={e => setFormData({...formData, customer_email: e.target.value})} required />
        <input className="w-full p-2 mb-2 border rounded" placeholder="Subject" value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} required />
        <textarea className="w-full p-2 mb-4 border rounded" placeholder="Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required />
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Submit</button>
      </form>

      {/* Ticket List */}
      <h2 className="text-2xl font-bold mb-4">Current Tickets</h2>
      <div className="space-y-4">
        {tickets.map(t => (
          <div key={t.ticket_id} className="p-4 border rounded-lg shadow-sm bg-white flex justify-between items-center">
            <div>
              <p className="font-bold text-lg">{t.ticket_id}: {t.subject}</p>
              <p className="text-sm text-gray-600">Customer: {t.customer_name} | Status: <span className="font-semibold text-blue-600">{t.status}</span></p>
            </div>
            {t.status !== 'Closed' && (
              <button 
                onClick={() => handleClose(t.ticket_id)}
                className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
              >
                Close Ticket
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;