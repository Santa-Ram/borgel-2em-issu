import { useState, useEffect } from 'react';
import { Trash2, Send, CheckCircle, XCircle } from 'lucide-react';
import API from '../api/client';
import toast from 'react-hot-toast';

const demo = [
  { id: 1, email: 'marie@example.com', subscribed_at: '2025-01-22T10:00:00Z', is_active: true },
  { id: 2, email: 'pierre@example.com', subscribed_at: '2025-01-20T09:00:00Z', is_active: true },
  { id: 3, email: 'sophie@example.com', subscribed_at: '2025-01-18T14:00:00Z', is_active: false },
];

export default function NewsletterAdmin() {
  const [subs, setSubs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/admin/newsletter/').then(r=>setSubs(r.data.results||r.data)).catch(()=>setSubs(demo)).finally(()=>setLoading(false));
  }, []);

  const del = async (id: number) => {
    if (!confirm('Désinscrire cet email ?')) return;
    try { await API.delete(`/admin/newsletter/${id}/`); setSubs(p=>p.filter(x=>x.id!==id)); toast.success('Désinscrit'); }
    catch { toast.error('Erreur'); }
  };

  const list = subs.length > 0 ? subs : demo;
  const active = list.filter(s=>s.is_active).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-white">Newsletter</h1><p className="text-sm text-white/50">{active} abonné{active!==1?'s':''} actif{active!==1?'s':''}</p></div>
        <div className="flex items-center gap-3">
          <div className="glass-card px-4 py-2 flex items-center gap-2"><Send size={14} className="text-orange-400"/><span className="text-sm text-white/70">{list.length} abonnés total</span></div>
        </div>
      </div>
      <div className="glass-card overflow-hidden">
        {loading ? <div className="p-8 text-center"><div className="animate-spin w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full mx-auto"/></div> : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-white/10"><th className="text-left py-3 px-4 text-white/50 text-xs uppercase">Email</th><th className="text-left py-3 px-4 text-white/50 text-xs uppercase hidden sm:table-cell">Date inscription</th><th className="text-left py-3 px-4 text-white/50 text-xs uppercase">Statut</th><th className="text-right py-3 px-4 text-white/50 text-xs uppercase">Action</th></tr></thead>
            <tbody>
              {list.map((s:any)=>(
                <tr key={s.id} className="border-b border-white/5 hover:bg-white/3 transition">
                  <td className="py-3 px-4 text-white">{s.email}</td>
                  <td className="py-3 px-4 hidden sm:table-cell text-white/50 text-xs">{new Date(s.subscribed_at).toLocaleDateString('fr-FR')}</td>
                  <td className="py-3 px-4">{s.is_active?<span className="badge badge-green flex items-center gap-1 w-fit"><CheckCircle size={10}/>Actif</span>:<span className="badge badge-red flex items-center gap-1 w-fit"><XCircle size={10}/>Inactif</span>}</td>
                  <td className="py-3 px-4 text-right"><button onClick={()=>del(s.id)} className="btn-ghost text-red-400 p-1.5"><Trash2 size={13}/></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
