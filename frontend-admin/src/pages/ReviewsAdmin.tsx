import { useState, useEffect } from 'react';
import { Plus, Trash2, Star, CheckCircle, XCircle } from 'lucide-react';
import API from '../api/client';
import toast from 'react-hot-toast';

const demo = [
  { id: 1, name: 'Marie L.', rating: 5, content: 'Cabinet exceptionnel !', source: 'Google', is_active: true, published_at: '2025-01-20' },
  { id: 2, name: 'Pierre M.', rating: 5, content: 'Suivi impeccable de mon dossier.', source: 'Google', is_active: true, published_at: '2025-01-15' },
  { id: 3, name: 'Sophie R.', rating: 4, content: 'Très professionnels.', source: 'Google', is_active: false, published_at: '2025-01-10' },
];

export default function ReviewsAdmin() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/admin/reviews/').then(r=>setReviews(r.data.results||r.data)).catch(()=>setReviews(demo)).finally(()=>setLoading(false));
  }, []);

  const toggle = async (r: any) => {
    try { await API.patch(`/admin/reviews/${r.id}/`,{is_active:!r.is_active}); setReviews(p=>p.map(x=>x.id===r.id?{...x,is_active:!x.is_active}:x)); toast.success('Mis à jour'); }
    catch { toast.error('Erreur'); }
  };
  const del = async (id: number) => {
    if (!confirm('Supprimer cet avis ?')) return;
    try { await API.delete(`/admin/reviews/${id}/`); setReviews(p=>p.filter(x=>x.id!==id)); toast.success('Supprimé'); }
    catch { toast.error('Erreur'); }
  };

  const list = reviews.length > 0 ? reviews : demo;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-white">Avis Clients</h1><p className="text-sm text-white/50">{list.length} avis</p></div>
        <button className="btn-primary"><Plus size={15}/> Ajouter avis</button>
      </div>
      <div className="glass-card overflow-hidden">
        {loading ? <div className="p-8 text-center"><div className="animate-spin w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full mx-auto"/></div> : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-white/10"><th className="text-left py-3 px-4 text-white/50 text-xs uppercase">Client</th><th className="text-left py-3 px-4 text-white/50 text-xs uppercase hidden md:table-cell">Avis</th><th className="text-left py-3 px-4 text-white/50 text-xs uppercase hidden sm:table-cell">Note</th><th className="text-left py-3 px-4 text-white/50 text-xs uppercase">Statut</th><th className="text-right py-3 px-4 text-white/50 text-xs uppercase">Actions</th></tr></thead>
            <tbody>
              {list.map((r:any)=>(
                <tr key={r.id} className="border-b border-white/5 hover:bg-white/3 transition">
                  <td className="py-3 px-4"><p className="text-white font-medium">{r.name}</p><p className="text-xs text-white/40">{r.source}</p></td>
                  <td className="py-3 px-4 hidden md:table-cell"><p className="text-white/60 text-xs line-clamp-1 max-w-[200px]">{r.content}</p></td>
                  <td className="py-3 px-4 hidden sm:table-cell"><div className="flex gap-0.5">{Array.from({length:5}).map((_,i)=><Star key={i} size={12} className={i<r.rating?'text-amber-400 fill-amber-400':'text-white/20'}/>)}</div></td>
                  <td className="py-3 px-4"><button onClick={()=>toggle(r)}>{r.is_active?<span className="badge badge-green flex items-center gap-1 w-fit"><CheckCircle size={10}/>Actif</span>:<span className="badge badge-red flex items-center gap-1 w-fit"><XCircle size={10}/>Inactif</span>}</button></td>
                  <td className="py-3 px-4"><div className="flex justify-end gap-1"><button className="btn-ghost p-1.5">✏️</button><button onClick={()=>del(r.id)} className="btn-ghost text-red-400 p-1.5"><Trash2 size={13}/></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
