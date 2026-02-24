import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { expertisesAPI } from '../api/client';
import HeroBanner from '../components/HeroBanner';
import { CardTeam, CardPost } from '../components/Cards';

const demoExpertise = {
  id: 1,
  name: 'Accidents de la circulation',
  slug: 'accidents-circulation',
  icon: '🚗',
  summary: 'Défense des victimes d\'accidents de la route pour une indemnisation complète.',
  description: `<p>Suite à un accident de la circulation, les victimes doivent faire face à des démarches complexes, notamment face aux compagnies d'assurance qui cherchent souvent à minimiser les indemnisations.</p><p>Notre cabinet intervient dès le lendemain de l'accident pour sécuriser vos droits et vous accompagner tout au long de la procédure d'indemnisation, que ce soit à l'amiable ou devant les tribunaux.</p>`,
  legal_elements: [
    'Loi Badinter du 5 juillet 1985',
    'Convention IRSA pour les expertises',
    'Nomenclature Dintilhac pour les postes de préjudice',
    'Barème indicatif de la Gazette du Palais',
  ],
  lawyers: [{ id: 1, name: 'Maître Borgel', role: 'Avocat associé' }],
};

export default function ExpertiseDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [expertise, setExpertise] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    expertisesAPI.detail(slug)
      .then((res) => setExpertise(res.data))
      .catch(() => setExpertise(demoExpertise))
      .finally(() => setLoading(false));
  }, [slug]);

  const e = expertise || demoExpertise;

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="glass-card animate-pulse w-full max-w-4xl h-96 rounded-3xl" /></div>;

  return (
    <>
      <Helmet>
        <title>{e.name} — Borgel & Associés</title>
        <meta name="description" content={e.summary} />
      </Helmet>

      <HeroBanner title={e.name} subtitle={e.summary} badge="Expertise" reduced />

      <div className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <Link to="/expertises" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white mb-8 transition">
            <ArrowLeft size={16} /> Toutes les expertises
          </Link>

          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-8"
              >
                <h2 className="text-xl font-bold text-white mb-5">Notre approche</h2>
                <div
                  className="prose prose-invert prose-sm max-w-none text-white/70 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: e.description }}
                />
              </motion.section>

              {/* Legal elements */}
              {e.legal_elements?.length > 0 && (
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="glass-card p-8"
                >
                  <h2 className="text-xl font-bold text-white mb-5">Références juridiques</h2>
                  <ul className="space-y-3">
                    {e.legal_elements.map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle size={16} className="text-orange-400 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-white/70">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.section>
              )}

              {/* Related posts */}
              {e.related_posts?.length > 0 && (
                <section>
                  <h2 className="text-xl font-bold text-white mb-5">Actualités liées</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {e.related_posts.map((post: any) => (
                      <CardPost key={post.id} post={post} />
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* CTA */}
              <div className="glass-card p-6 text-center border-orange-500/20">
                <div className="w-14 h-14 rounded-2xl bg-orange-500/15 flex items-center justify-center mx-auto mb-4 text-2xl">
                  {e.icon}
                </div>
                <h3 className="font-bold text-white mb-2">Besoin d'aide ?</h3>
                <p className="text-sm text-white/60 mb-5">Consultez l'un de nos avocats spécialisés</p>
                <Link
                  to={`/contact?expertise=${e.slug}`}
                  className="btn-primary w-full justify-center"
                >
                  Prendre rendez-vous <ArrowRight size={14} />
                </Link>
              </div>

              {/* Lawyers */}
              {e.lawyers?.length > 0 && (
                <div className="glass-card p-6">
                  <h3 className="font-bold text-white mb-4">Avocats spécialisés</h3>
                  <div className="space-y-3">
                    {e.lawyers.map((lawyer: any) => (
                      <CardTeam key={lawyer.id} member={lawyer} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
