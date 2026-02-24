import { useState, useEffect } from 'react';
import { Plus, Trash2, Eye, Search, CheckCircle, XCircle } from 'lucide-react';
import API from '../api/client';
import toast from 'react-hot-toast';

const demoPosts = [
  { id: 1, title: 'Nouvelles règles d\'indemnisation 2025', slug: 'indemnisation-2025', published: true, views: 234, created_at: '2025-01-15', expertise: { name: 'Accidents de la circulation' } },
  { id: 2, title: 'Faute médicale : comment réagir ?', slug: 'faute-medicale', published: true, views: 189, created_at: '2025-01-10', expertise: { name: 'Droit de la santé' } },
  { id: 3, title: 'Accident du travail et indemnisation', slug: 'accident-travail', published: false, views: 0, created_at: '2025-01-05', expertise: null },
];

export default function PostsAdmin() {
  const [posts, setPosts] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/admin/posts/').then((res) => setPosts(res.data.results || res.data))
      .catch(() => setPosts(demoPosts)).finally(() => setLoading(false));
  }, []);

  const displayed = (posts.length > 0 ? posts : demoPosts).filter(
    (p) => p.title.toLowerCase().includes(search.toLowerCase())
  );

  const togglePublish = async (post: any) => {
    try {
      await API.patch(`/admin/posts/${post.id}/`, { published: !post.published });
      setPosts((prev) => prev.map((p) => p.id === post.id ? { ...p, published: !p.published } : p));
      toast.success(post.published ? 'Post dépublié' : 'Post publié');
    } catch { toast.error('Erreur lors de la modification'); }
  };

  const deletePost = async (id: number) => {
    if (!confirm('Supprimer ce post définitivement ?')) return;
    try {
      await API.delete(`/admin/posts/${id}/`);
      setPosts((prev) => prev.filter((p) => p.id !== id));
      toast.success('Post supprimé');
    } catch { toast.error('Erreur lors de la suppression'); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Gestion des Posts</h1>
          <p className="text-sm text-white/50">{displayed.length} article{displayed.length !== 1 ? 's' : ''}</p>
        </div>
        <button className="btn-primary">
          <Plus size={15} /> Nouveau post
        </button>
      </div>

      <div className="glass-card p-4">
        <div className="relative mb-4">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
          <input type="search" placeholder="Rechercher..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-dark pl-9 max-w-xs" />
        </div>

        {loading ? (
          <div className="space-y-2">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-12 bg-white/5 rounded-xl animate-pulse" />)}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-3 text-white/50 font-medium text-xs uppercase tracking-wider">Titre</th>
                  <th className="text-left py-3 px-3 text-white/50 font-medium text-xs uppercase tracking-wider hidden md:table-cell">Expertise</th>
                  <th className="text-left py-3 px-3 text-white/50 font-medium text-xs uppercase tracking-wider hidden sm:table-cell">Vues</th>
                  <th className="text-left py-3 px-3 text-white/50 font-medium text-xs uppercase tracking-wider">Statut</th>
                  <th className="text-right py-3 px-3 text-white/50 font-medium text-xs uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {displayed.map((post) => (
                  <tr key={post.id} className="border-b border-white/5 hover:bg-white/3 transition">
                    <td className="py-3 px-3">
                      <p className="text-white font-medium truncate max-w-[200px]">{post.title}</p>
                      <p className="text-xs text-white/40">{new Date(post.created_at).toLocaleDateString('fr-FR')}</p>
                    </td>
                    <td className="py-3 px-3 hidden md:table-cell">
                      {post.expertise ? <span className="badge badge-blue">{post.expertise.name}</span> : <span className="text-white/30 text-xs">—</span>}
                    </td>
                    <td className="py-3 px-3 hidden sm:table-cell">
                      <div className="flex items-center gap-1 text-white/60 text-xs"><Eye size={12} />{post.views}</div>
                    </td>
                    <td className="py-3 px-3">
                      <button onClick={() => togglePublish(post)}>
                        {post.published ? <span className="badge badge-green flex items-center gap-1"><CheckCircle size={10} />Publié</span> : <span className="badge badge-red flex items-center gap-1"><XCircle size={10} />Brouillon</span>}
                      </button>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex justify-end gap-1">
                        <button className="btn-ghost text-xs p-1.5" title="Éditer">✏️</button>
                        <button onClick={() => deletePost(post.id)} className="btn-ghost text-red-400 text-xs p-1.5" title="Supprimer"><Trash2 size={13} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
