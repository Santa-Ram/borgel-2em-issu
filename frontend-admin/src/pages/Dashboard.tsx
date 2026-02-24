import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FileText, Users, Mail, Star, Eye, TrendingUp, Plus, MessageSquare } from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';
import API from '../api/client';

const lineData = [
  { month: 'Août', messages: 4 }, { month: 'Sep', messages: 7 }, { month: 'Oct', messages: 5 },
  { month: 'Nov', messages: 9 }, { month: 'Déc', messages: 12 }, { month: 'Jan', messages: 8 },
];

const barData = [
  { name: 'Accidents circ.', vues: 450 }, { name: 'Droit santé', vues: 320 },
  { name: 'Assurance', vues: 280 }, { name: 'Resp. méd.', vues: 210 },
  { name: 'Acc. travail', vues: 190 },
];

const customTooltipStyle = {
  backgroundColor: '#0d1435',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '12px',
  color: '#fff',
};

const statCards = [
  { label: 'Posts publiés', value: '24', icon: FileText, color: 'text-blue-400', bg: 'bg-blue-500/15', trend: '+3 ce mois' },
  { label: 'Membres équipe', value: '6', icon: Users, color: 'text-green-400', bg: 'bg-green-500/15', trend: 'Équipe complète' },
  { label: 'Messages reçus', value: '47', icon: Mail, color: 'text-orange-400', bg: 'bg-orange-500/15', trend: '8 non lus' },
  { label: 'Avis clients', value: '4.9★', icon: Star, color: 'text-amber-400', bg: 'bg-amber-500/15', trend: '52 avis au total' },
];

const recentContacts = [
  { id: 1, name: 'Marie Dupont', email: 'marie@example.com', created_at: '2025-01-22T10:30:00Z', is_read: false, message: 'Suite à mon accident de voiture, je souhaite...' },
  { id: 2, name: 'Pierre Martin', email: 'pierre@example.com', created_at: '2025-01-21T15:20:00Z', is_read: true, message: 'Je cherche un avocat spécialisé en fautes médicales...' },
  { id: 3, name: 'Sophie Bernard', email: 'sophie@example.com', created_at: '2025-01-21T09:15:00Z', is_read: false, message: 'Mon employeur refuse de reconnaître mon accident...' },
  { id: 4, name: 'Jean Leroy', email: 'jean@example.com', created_at: '2025-01-20T14:45:00Z', is_read: true, message: 'Besoin d\'informations sur l\'aide juridictionnelle...' },
  { id: 5, name: 'Claire Moreau', email: 'claire@example.com', created_at: '2025-01-20T11:00:00Z', is_read: false, message: 'Victime d\'une infection nosocomiale...' },
];

export default function Dashboard() {
  const [contacts, setContacts] = useState(recentContacts);

  useEffect(() => {
    API.get('/admin/contacts/').then((res) => {
      setContacts((res.data.results || res.data).slice(0, 5));
    }).catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-sm text-white/50 mt-0.5">Bienvenue dans l'espace d'administration</p>
        </div>
        <div className="flex gap-2">
          <Link to="/posts" className="btn-primary">
            <Plus size={15} /> Nouveau post
          </Link>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="stat-card"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center flex-shrink-0`}>
                <card.icon size={18} className={card.color} />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-white/50 truncate">{card.label}</p>
                <p className="text-xl font-bold text-white">{card.value}</p>
              </div>
            </div>
            <p className="text-xs text-white/40">{card.trend}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-5">
            <TrendingUp size={16} className="text-orange-400" />
            <h2 className="font-semibold text-white text-sm">Messages reçus (6 mois)</h2>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={customTooltipStyle} />
              <Line type="monotone" dataKey="messages" stroke="#f97316" strokeWidth={2.5} dot={{ fill: '#f97316', strokeWidth: 0, r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-5">
            <Eye size={16} className="text-blue-400" />
            <h2 className="font-semibold text-white text-sm">Expertises les plus consultées</h2>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
              <XAxis type="number" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} width={90} />
              <Tooltip contentStyle={customTooltipStyle} />
              <Bar dataKey="vues" fill="#3b82f6" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent contacts */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <MessageSquare size={16} className="text-orange-400" />
            <h2 className="font-semibold text-white text-sm">Derniers messages</h2>
          </div>
          <Link to="/contacts" className="text-xs text-orange-400 hover:text-orange-300 transition">Voir tout →</Link>
        </div>
        <div className="space-y-2">
          {(contacts.length > 0 ? contacts : recentContacts).map((contact: any) => (
            <div key={contact.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition group">
              <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 font-bold text-sm flex-shrink-0">
                {contact.name[0]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-white truncate">{contact.name}</p>
                  {!contact.is_read && <span className="badge badge-orange">Nouveau</span>}
                </div>
                <p className="text-xs text-white/40 truncate">{contact.message || contact.email}</p>
              </div>
              <p className="text-xs text-white/30 flex-shrink-0">
                {new Date(contact.created_at).toLocaleDateString('fr-FR')}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Nouveau post', url: '/posts', icon: FileText, color: 'bg-blue-500/15 text-blue-400' },
          { label: 'Ajouter membre', url: '/team', icon: Users, color: 'bg-green-500/15 text-green-400' },
          { label: 'Ajouter avis', url: '/reviews', icon: Star, color: 'bg-amber-500/15 text-amber-400' },
          { label: 'Voir messages', url: '/contacts', icon: Mail, color: 'bg-orange-500/15 text-orange-400' },
        ].map(({ label, url, icon: Icon, color }) => (
          <Link key={label} to={url} className="glass-card p-4 text-center hover:border-white/20 transition group">
            <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition`}>
              <Icon size={18} />
            </div>
            <p className="text-xs text-white/70 group-hover:text-white transition">{label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
