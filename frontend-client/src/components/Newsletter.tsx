import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import toast from 'react-hot-toast';
import { newsletterAPI } from '../api/client';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await newsletterAPI.subscribe(email);
      toast.success('Inscription confirmée ! Merci de votre intérêt.');
      setEmail('');
    } catch {
      toast.error('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] aspect-square rounded-full bg-orange-600/10 blur-[150px]" />
      </div>
      <div className="max-w-2xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label">Restez informé</p>
          <h2 className="section-title">Newsletter juridique</h2>
          <p className="text-white/60 mb-8 max-w-lg mx-auto">
            Recevez nos actualités juridiques, arrêts importants et conseils pratiques directement dans votre boîte mail.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="votre@email.fr"
              required
              className="flex-1 input-dark"
            />
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary flex-shrink-0 disabled:opacity-60"
            >
              <Send size={16} />
              {loading ? 'Envoi...' : "S'inscrire"}
            </motion.button>
          </form>
          <p className="mt-4 text-xs text-white/30">
            Pas de spam. Désinscription à tout moment.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
