import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './index.css';
import { LangProvider } from './i18n';
import { useStore } from './store';
import Layout from './components/Layout';
import Home from './pages/Home';
import Send from './pages/Send';
import Track from './pages/Track';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Auth from './pages/Auth';
import Account from './pages/Account';
import Staff from './pages/Staff';
import NotFound from './pages/NotFound';

function Guard({ role, children }) {
  const user = useStore((s) => s.user);
  if (!user) return <Navigate to="/connexion" replace />;
  if (role === 'staff' && user.role !== 'staff') return <Navigate to="/compte" replace />;
  if (role === 'client' && user.role === 'staff') return <Navigate to="/back-office" replace />;
  return children;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LangProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="envoyer" element={<Send />} />
            <Route path="suivi" element={<Track />} />
            <Route path="suivi/:code" element={<Track />} />
            <Route path="services" element={<Services />} />
            <Route path="a-propos" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="connexion" element={<Auth />} />
            <Route path="compte" element={<Guard role="client"><Account /></Guard>} />
            <Route path="back-office" element={<Guard role="staff"><Staff /></Guard>} />
            <Route path="about-us" element={<Navigate to="/a-propos" replace />} />
            <Route path="sign-in" element={<Navigate to="/connexion" replace />} />
            <Route path="sign-up" element={<Navigate to="/connexion" replace />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LangProvider>
  </React.StrictMode>,
);
