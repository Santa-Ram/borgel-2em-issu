import { useState, useEffect } from 'react';
import { Mail, Trash2, CheckCircle } from 'lucide-react';
import API from '../api/client';
import toast from 'react-hot-toast';

const demo = [
  { id: 1, name: 'Marie Dupont', email: 'marie@example.com', message: 'Suite à mon accident...', is_read: false, created_at: '2025-01-22T10:30:00Z' },
  { id: 2, name: 'Pierre Martin', email: 'pierre@example.com', message: 'Je cherche un avocat...', is_read: true, created_at: '2025-01-21T15:20:00Z' },
  { id: 3, name: 'Sophie Bernard', email: 'sophie@example.com', message: 'Mon employeur refuse...', is_read: false, created_at: '2025-01-21T09:15:00Z' },
];

export default function ContactsAdmin() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all'|'unread'>('all');

  useEffect(() => {
    API.get('/admin/contacts/').then(r => setContacts(r.data.results || r.data))
      .catch(() => setContacts(demo)).finally(() => setLoading(false));
  }, []);

  const markRead = async (id: number) => {
    try { await API.patch(`/admin/contacts/${id}/mark-read/`); setContacts(p => p.map(c => c.id===id?{...c,is_read:true}:c)); toast.success('Marqué lu'); }
    catch { toast.error('Erreur'); }
  };
  const del = async (id: number) => {
    if (!confirm('Supprimer?')) return;
    try { await API.delete(`/admin/contacts/${id}/`); setContacts(p=>p.filter(c=>c.id!==id)); toast.success('Supprimé'); }
    catch { toast.error('Erreur'); }
  };

  const list = (contacts.length > 0 ? contacts : demo).filter(c => filter==='all' || !c.is_read);
  const unread = (contacts.length > 0 ? contacts : demo).filter(c=>!c.is_read).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-white">Messages de contact</h1><p className="text-sm text-white/50">{unread} non lu{unread!==1?'s':''}</p></div>
      </div>
      <div className="flex gap-2">
        {(['all','unread'] as const).map(f=>(
          <button key={f} onClick={()=>setFilter(f)} className={`px-4 py-1.5 rounded-full text-sm transition ${filter===f?'bg-orange-500/20 text-orange-400 border border-orange-500/30':'text-white/60 hover:text-white bg-white/5'}`}>
            {f==='all'?'Tous':'Non lus'}{f==='unread'&&unread>0&&<span className="ml-2 badge badge-orange">{unread}</span>}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {loading ? Array.from({length:3}).map((_,i)=><div key={i} className="glass-card h-20 animate-pulse"/>) :
          list.map((c:any)=>(
            <div key={c.id} className={`glass-card p-4 ${!c.is_read?'border-orange-500/20':''}`}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 font-bold flex-shrink-0">{c.name[0]}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium text-white">{c.name}</p>
                    {!c.is_read&&<span className="badge badge-orange">Nouveau</span>}
                    <p className="text-xs text-white/30 ml-auto">{new Date(c.created_at).toLocaleDateString('fr-FR')}</p>
                  </div>
                  <p className="text-xs text-white/50 flex items-center gap-1 mb-1"><Mail size={10}/>{c.email}</p>
                  <p className="text-sm text-white/70 line-clamp-2">{c.message}</p>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  {!c.is_read&&<button onClick={()=>markRead(c.id)} className="btn-ghost p-1.5" title="Marquer lu"><CheckCircle size={14} className="text-green-400"/></button>}
                  <button onClick={()=>del(c.id)} className="btn-ghost text-red-400 p-1.5" title="Supprimer"><Trash2 size={14}/></button>
                </div>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  );
}
