import { useState, useEffect } from 'react';
import { Plus, Trash2, Search, CheckCircle, XCircle } from 'lucide-react';
import API from '../api/client';
import toast from 'react-hot-toast';

const demoTeam = [
  { id: 1, name: 'Maître Borgel', role: 'Avocat associé fondateur', is_active: true, order: 1 },
  { id: 2, name: 'Sophie Durand', role: 'Avocate senior', is_active: true, order: 2 },
  { id: 3, name: 'Thomas Martin', role: 'Avocat collaborateur', is_active: true, order: 3 },
];

export default function TeamAdmin() {
  const [members, setMembers] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/admin/team/').then((res) => setMembers(res.data.results || res.data))
      .catch(() => setMembers(demoTeam)).finally(() => setLoading(false));
  }, []);

  const displayed = (members.length > 0 ? members : demoTeam).filter(m => m.name.toLowerCase().includes(search.toLowerCase()));

  const deleteMember = async (id: number) => {
    if (!confirm('Supprimer ce membre ?')) return;
    try { await API.delete(`/admin/team/${id}/`); setMembers(p => p.filter(m => m.id !== id)); toast.success('Membre supprimé'); }
    catch { toast.error('Erreur'); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-white">Équipe</h1><p className="text-sm text-white/50">{displayed.length} membre{displayed.length !== 1 ? 's' : ''}</p></div>
        <button className="btn-primary"><Plus size={15} /> Ajouter membre</button>
      </div>
      <div className="glass-card p-4">
        <div className="relative mb-4"><Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" /><input type="search" placeholder="Rechercher..." value={search} onChange={e => setSearch(e.target.value)} className="input-dark pl-9 max-w-xs" /></div>
        {loading ? <div className="space-y-2">{Array.from({length:3}).map((_,i)=><div key={i} className="h-12 bg-white/5 rounded-xl animate-pulse"/>)}</div> : (
          <div className="overflow-x-auto"><table className="w-full text-sm">
            <thead><tr className="border-b border-white/10"><th className="text-left py-3 px-3 text-white/50 text-xs uppercase">Membre</th><th className="text-left py-3 px-3 text-white/50 text-xs uppercase hidden md:table-cell">Rôle</th><th className="text-left py-3 px-3 text-white/50 text-xs uppercase">Statut</th><th className="text-right py-3 px-3 text-white/50 text-xs uppercase">Actions</th></tr></thead>
            <tbody>{displayed.map(m => (
              <tr key={m.id} className="border-b border-white/5 hover:bg-white/3 transition">
                <td className="py-3 px-3"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 font-bold text-sm">{m.name[0]}</div><span className="text-white font-medium">{m.name}</span></div></td>
                <td className="py-3 px-3 hidden md:table-cell text-white/60">{m.role}</td>
                <td className="py-3 px-3">{m.is_active ? <span className="badge badge-green flex items-center gap-1 w-fit"><CheckCircle size={10}/>Actif</span> : <span className="badge badge-red flex items-center gap-1 w-fit"><XCircle size={10}/>Inactif</span>}</td>
                <td className="py-3 px-3"><div className="flex justify-end gap-1"><button className="btn-ghost text-xs p-1.5">✏️</button><button onClick={()=>deleteMember(m.id)} className="btn-ghost text-red-400 text-xs p-1.5"><Trash2 size={13}/></button></div></td>
              </tr>
            ))}</tbody>
          </table></div>
        )}
      </div>
    </div>
  );
}
