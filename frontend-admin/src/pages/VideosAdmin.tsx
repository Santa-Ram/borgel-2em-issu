import { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle, XCircle, Play } from 'lucide-react';
import API from '../api/client';
import toast from 'react-hot-toast';

const demo = [
  { id: 1, title: 'Comment se passe une expertise médicale ?', url: 'https://youtube.com/embed/xxx', is_active: true, order: 1 },
  { id: 2, title: 'Indemnisation : les étapes clés', url: 'https://youtube.com/embed/yyy', is_active: true, order: 2 },
  { id: 3, title: 'Faute médicale : quand consulter ?', url: 'https://youtube.com/embed/zzz', is_active: false, order: 3 },
];

export default function VideosAdmin() {
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/admin/videos/').then(r=>setVideos(r.data.results||r.data)).catch(()=>setVideos(demo)).finally(()=>setLoading(false));
  }, []);

  const toggle = async (v: any) => {
    try { await API.patch(`/admin/videos/${v.id}/`,{is_active:!v.is_active}); setVideos(p=>p.map(x=>x.id===v.id?{...x,is_active:!x.is_active}:x)); toast.success('Mis à jour'); }
    catch { toast.error('Erreur'); }
  };
  const del = async (id: number) => {
    if (!confirm('Supprimer cette vidéo ?')) return;
    try { await API.delete(`/admin/videos/${id}/`); setVideos(p=>p.filter(x=>x.id!==id)); toast.success('Supprimé'); }
    catch { toast.error('Erreur'); }
  };

  const list = videos.length > 0 ? videos : demo;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-white">Vidéos</h1><p className="text-sm text-white/50">{list.length} vidéo{list.length!==1?'s':''}</p></div>
        <button className="btn-primary"><Plus size={15}/> Ajouter vidéo</button>
      </div>
      <div className="glass-card overflow-hidden">
        {loading ? <div className="p-8 text-center"><div className="animate-spin w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full mx-auto"/></div> : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-white/10"><th className="text-left py-3 px-4 text-white/50 text-xs uppercase">Titre</th><th className="text-left py-3 px-4 text-white/50 text-xs uppercase hidden md:table-cell">URL</th><th className="text-left py-3 px-4 text-white/50 text-xs uppercase">Statut</th><th className="text-right py-3 px-4 text-white/50 text-xs uppercase">Actions</th></tr></thead>
            <tbody>
              {list.map((v:any)=>(
                <tr key={v.id} className="border-b border-white/5 hover:bg-white/3 transition">
                  <td className="py-3 px-4"><div className="flex items-center gap-2"><Play size={14} className="text-orange-400 flex-shrink-0"/><p className="text-white font-medium truncate max-w-[180px]">{v.title}</p></div></td>
                  <td className="py-3 px-4 hidden md:table-cell"><p className="text-white/40 text-xs truncate max-w-[150px]">{v.url}</p></td>
                  <td className="py-3 px-4"><button onClick={()=>toggle(v)}>{v.is_active?<span className="badge badge-green flex items-center gap-1 w-fit"><CheckCircle size={10}/>Actif</span>:<span className="badge badge-red flex items-center gap-1 w-fit"><XCircle size={10}/>Inactif</span>}</button></td>
                  <td className="py-3 px-4"><div className="flex justify-end gap-1"><button className="btn-ghost p-1.5">✏️</button><button onClick={()=>del(v.id)} className="btn-ghost text-red-400 p-1.5"><Trash2 size={13}/></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
