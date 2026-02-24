import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, FileText, Users, Image, Mail, Award,
  Star, Video, Send, BarChart3, LogOut, ChevronUp,
  ChevronDown, Search, Bell, Scale, Menu, X
} from 'lucide-react';

const sidebarItems = [
  { label: 'Dashboard', url: '/', icon: LayoutDashboard },
  { label: 'Posts', url: '/posts', icon: FileText },
  { label: 'Équipe', url: '/team', icon: Users },
  { label: 'Expertises', url: '/expertises', icon: Award },
  { label: 'Galerie', url: '/gallery', icon: Image },
  { label: 'Contacts', url: '/contacts', icon: Mail },
  { label: 'Avis Clients', url: '/reviews', icon: Star },
  { label: 'Vidéos', url: '/videos', icon: Video },
  { label: 'Newsletter', url: '/newsletter', icon: Send },
  { label: 'Statistiques', url: '/stats', icon: BarChart3 },
];

interface Props {
  children: React.ReactNode;
}

export default function AdminSidebarLayout({ children }: Props) {
  const location = useLocation();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    navigate('/login');
  };

  const isActive = (url: string) => {
    if (url === '/') return location.pathname === '/';
    return location.pathname.startsWith(url);
  };

  const SidebarContent = () => (
    <>
      {/* Header */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center">
            <Scale size={16} className="text-orange-400" />
          </div>
          <span className="font-poppins font-bold text-sm tracking-wide text-white">BORGEL ADMIN</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
        {sidebarItems.map(({ label, url, icon: Icon }) => (
          <Link
            key={url}
            to={url}
            onClick={() => setSidebarOpen(false)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition ${
              isActive(url)
                ? 'bg-orange-500/15 text-orange-400 border border-orange-500/20'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <Icon size={15} />
            {label}
          </Link>
        ))}
      </nav>

      {/* Profile */}
      <div className="p-3 border-t border-white/10">
        <button
          onClick={() => setProfileOpen(!profileOpen)}
          className="flex items-center gap-3 w-full px-3 py-2 rounded-xl hover:bg-white/5 transition"
        >
          <div className="w-8 h-8 rounded-full bg-orange-500/30 flex items-center justify-center text-orange-400 font-bold text-sm flex-shrink-0">
            A
          </div>
          <div className="flex-1 text-left min-w-0">
            <p className="text-sm font-medium text-white truncate">Administrateur</p>
            <p className="text-xs text-white/40 truncate">admin@borgel.fr</p>
          </div>
          {profileOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </button>
        <AnimatePresence>
          {profileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="mt-1"
            >
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-xl transition w-full"
              >
                <LogOut size={14} /> Déconnexion
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-[#080d1e] text-white overflow-hidden">
      {/* Sidebar desktop */}
      <aside className="hidden lg:flex w-60 flex-col border-r border-white/10 bg-[#0a0f1e]">
        <SidebarContent />
      </aside>

      {/* Sidebar mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-black/60 z-40"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -240 }}
              animate={{ x: 0 }}
              exit={{ x: -240 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-60 flex flex-col bg-[#0a0f1e] border-r border-white/10 z-50"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Topbar */}
        <header className="h-14 border-b border-white/10 px-4 lg:px-6 flex items-center justify-between bg-[#080d1e]/80 backdrop-blur flex-shrink-0">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 text-white/60 hover:text-white transition"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Menu"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="hidden sm:flex relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                className="bg-white/5 border border-white/10 rounded-xl pl-8 pr-4 py-1.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-orange-500/50 transition w-52"
                placeholder="Rechercher..."
              />
            </div>
          </div>
          <button className="relative p-2 text-white/60 hover:text-white transition" aria-label="Notifications">
            <Bell size={18} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full" />
          </button>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
