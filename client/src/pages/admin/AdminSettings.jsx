import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const AdminSettings = () => {
  const { user } = useAuth();
  const [settings, setSettings] = useState({
    companyName: 'RYVOJEX',
    tagline: '',
    officialEmail: '',
    supportPhone: '',
    whatsappCommunityLink: '',
  });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    api.get('/settings').then(({ data }) => {
      if (data.settings) setSettings(data.settings);
    });
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    await api.put('/settings', settings);
    setMsg('Settings updated.');
  };

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-white font-display">Platform Settings</h1>

      <form onSubmit={handleSave} className="glass-card p-6 space-y-4">
        {msg && <div className="text-sm text-emerald-400">{msg}</div>}
        <div>
          <label className="block text-xs text-slate-400 mb-1">Official Email</label>
          <input
            value={settings.officialEmail || ''}
            onChange={(e) => setSettings({ ...settings, officialEmail: e.target.value })}
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Support Phone</label>
          <input
            value={settings.supportPhone || ''}
            onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })}
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">WhatsApp Community Link</label>
          <input
            value={settings.whatsappCommunityLink || ''}
            onChange={(e) => setSettings({ ...settings, whatsappCommunityLink: e.target.value })}
            className="input-field"
          />
        </div>
        <button type="submit" className="btn-primary text-sm">
          <Save className="w-4 h-4" />
          Save Settings
        </button>
      </form>

      {user?.role === 'super_admin' && (
        <div className="glass-card p-5 text-xs text-slate-400">
          Super Admin privileges active. You can manage admin accounts via <code className="text-purple-300">/api/admin/admins</code>.
        </div>
      )}
    </div>
  );
};

export default AdminSettings;
