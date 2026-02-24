import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import AdminSidebarLayout from './components/SidebarLayout';
import LoginAdmin from './pages/LoginAdmin';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const PostsAdmin = lazy(() => import('./pages/PostsAdmin'));
const TeamAdmin = lazy(() => import('./pages/TeamAdmin'));
const GalleryAdmin = lazy(() => import('./pages/GalleryAdmin'));
const ContactsAdmin = lazy(() => import('./pages/ContactsAdmin'));
const ExpertisesAdmin = lazy(() => import('./pages/ExpertisesAdmin'));
const ReviewsAdmin = lazy(() => import('./pages/ReviewsAdmin'));
const VideosAdmin = lazy(() => import('./pages/VideosAdmin'));
const NewsletterAdmin = lazy(() => import('./pages/NewsletterAdmin'));
const StatsAdmin = lazy(() => import('./pages/StatsAdmin'));

function PageLoader() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <div key={i} className="w-2 h-2 rounded-full bg-orange-500 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
    </div>
  );
}

function isAuthenticated() {
  return !!localStorage.getItem('access_token');
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" toastOptions={{ style: { background: '#0d1435', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' } }} />
      <Routes>
        {/* Login — accessible sans auth */}
        <Route path="/login" element={<LoginAdmin />} />

        {/* Toutes les routes protégées */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <AdminSidebarLayout>
                <Suspense fallback={<PageLoader />}>
                  <Routes>
                    <Route index element={<Dashboard />} />
                    <Route path="posts" element={<PostsAdmin />} />
                    <Route path="team" element={<TeamAdmin />} />
                    <Route path="expertises" element={<ExpertisesAdmin />} />
                    <Route path="gallery" element={<GalleryAdmin />} />
                    <Route path="contacts" element={<ContactsAdmin />} />
                    <Route path="reviews" element={<ReviewsAdmin />} />
                    <Route path="videos" element={<VideosAdmin />} />
                    <Route path="newsletter" element={<NewsletterAdmin />} />
                    <Route path="stats" element={<StatsAdmin />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </Suspense>
              </AdminSidebarLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
