import { useEffect, useState } from 'react';
import api from '../../services/api';

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);

  const loadMessages = async () => {
    const { data } = await api.get('/contact');
    setMessages(data.messages || []);
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const updateStatus = async (id, status) => {
    await api.put(`/contact/${id}`, { status });
    loadMessages();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white font-display">Contact Messages</h1>
      <div className="space-y-3">
        {messages.map((m) => (
          <div key={m._id} className="glass-card p-5 space-y-2">
            <div className="flex items-center justify-between">
              <div className="font-semibold text-white">{m.subject}</div>
              <select
                value={m.status}
                onChange={(e) => updateStatus(m._id, e.target.value)}
                className="input-field w-32 py-1 px-2 text-xs"
              >
                <option value="new">New</option>
                <option value="read">Read</option>
                <option value="replied">Replied</option>
              </select>
            </div>
            <div className="text-xs text-slate-400">
              From: {m.name} ({m.email}) {m.phone && `• ${m.phone}`}
            </div>
            <p className="text-sm text-slate-300">{m.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminMessages;
