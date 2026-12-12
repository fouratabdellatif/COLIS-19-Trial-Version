import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut, ArrowUp, LayoutDashboard, Globe, Github, MapPin, Clock } from 'lucide-react';
import { Logo } from './ui';
import { useT } from '../i18n';
import { useStore, actions } from '../store';

function LangSwitch({ dark }) {
  const { lang, setLang } = useT();
  return (
    <button onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-bold uppercase ${dark ? 'text-white/80 hover:bg-white/10' : 'text-ink-700 hover:bg-ink-100/70'}`}
      aria-label={lang === 'fr' ? 'Switch to English' : 'Passer en français'}>
      <Globe className="h-4 w-4" />{lang === 'fr' ? 'EN' : 'FR'}
    </button>
  );
}

function Navbar() {
  const { t } = useT();
  const user = useStore((s) => s.user);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 20); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  useEffect(() => setOpen(false), [pathname]);

  const dark = !scrolled && !open; // every page starts with a dark hero
  const links = [['/', t('nav.home')], ['/envoyer', t('nav.send')], ['/suivi', t('nav.track')], ['/services', t('nav.services')], ['/a-propos', t('nav.about')], ['/contact', t('nav.contact')]];
  const accountPath = user?.role === 'staff' ? '/back-office' : '/compte';
  const linkCls = ({ isActive }) => `rounded-lg px-3 py-2 text-sm font-medium transition ${isActive ? (dark ? 'text-white bg-white/10' : 'text-brand-600 bg-brand-50') : dark ? 'text-white/75 hover:text-white' : 'text-ink-700 hover:text-ink-900'}`;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${dark ? 'bg-transparent' : 'bg-white/90 shadow-sm backdrop-blur'}`}>
      <div className="container-x flex h-16 items-center justify-between sm:h-20">
        <Link to="/" aria-label="COLIS-19"><Logo light={dark} /></Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map(([to, label]) => <NavLink key={to} to={to} end className={linkCls}>{label}</NavLink>)}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <LangSwitch dark={dark} />
          {user ? (
            <>
              <Link to={accountPath} className={dark ? 'btn bg-white/10 text-white hover:bg-white/20' : 'btn-light'}>
                {user.role === 'staff' ? <LayoutDashboard className="h-4 w-4" /> : <User className="h-4 w-4" />}{user.role === 'staff' ? t('nav.staff') : user.name}
              </Link>
              <button onClick={() => { actions.signOut(); navigate('/'); }} className={`rounded-lg p-2.5 ${dark ? 'text-white/70 hover:bg-white/10' : 'text-ink-500 hover:bg-ink-100'}`} aria-label={t('nav.signOut')} title={t('nav.signOut')}><LogOut className="h-4 w-4" /></button>
            </>
          ) : (
            <Link to="/connexion" className={dark ? 'btn bg-white text-ink-900 hover:bg-peach-100' : 'btn-primary'}>{t('nav.signIn')}</Link>
          )}
        </div>
        <div className="flex items-center gap-1 lg:hidden">
          <LangSwitch dark={dark} />
          <button onClick={() => setOpen((o) => !o)} className={`rounded-lg p-2 ${dark ? 'text-white' : 'text-ink-800'}`} aria-label="Menu" aria-expanded={open}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-ink-100 bg-white lg:hidden">
          <nav className="container-x flex flex-col gap-1 py-4">
            {links.map(([to, label]) => <NavLink key={to} to={to} end className={linkCls}>{label}</NavLink>)}
            <div className="mt-3 grid gap-2">
              {user ? (
                <>
                  <Link to={accountPath} className="btn-light">{user.role === 'staff' ? t('nav.staff') : t('nav.account')}</Link>
                  <button onClick={() => { actions.signOut(); navigate('/'); }} className="btn-ghost">{t('nav.signOut')}</button>
                </>
              ) : <Link to="/connexion" className="btn-primary">{t('nav.signIn')}</Link>}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function Footer() {
  const { t } = useT();
  return (
    <footer className="bg-ink-900 text-ink-300">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm">{t('footer.tag')}</p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm">
            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-peach-400" />{t('contact.where')}</span>
            <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4 text-peach-400" />{t('contact.hours')}</span>
          </div>
        </div>
        <div>
          <p className="font-semibold text-white">{t('footer.links')}</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-white" to="/envoyer">{t('nav.send')}</Link></li>
            <li><Link className="hover:text-white" to="/suivi">{t('nav.track')}</Link></li>
            <li><Link className="hover:text-white" to="/services">{t('nav.services')}</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">{t('footer.help')}</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-white" to="/a-propos">{t('nav.about')}</Link></li>
            <li><Link className="hover:text-white" to="/contact">{t('nav.contact')}</Link></li>
            <li><Link className="hover:text-white" to="/connexion">{t('nav.signIn')}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} COLIS-19. {t('footer.rights')}</p>
          <p className="inline-flex flex-wrap items-center gap-1.5">
            {t('footer.demo')} <a className="font-semibold text-white hover:text-peach-300" href="https://fourat-abdellatif.netlify.app/" target="_blank" rel="noreferrer">Fourat Abdellatif</a>
            <a className="ml-1 rounded p-1 hover:bg-white/10" href="https://github.com/fouratabdellatif/COLIS-19-Trial-Version" target="_blank" rel="noreferrer" aria-label="GitHub"><Github className="h-4 w-4" /></a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => { const f = () => setShow(window.scrollY > 600); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Top"
      className={`fixed bottom-5 right-5 z-40 grid h-11 w-11 place-items-center rounded-full bg-ink-800 text-peach-400 shadow-soft transition hover:bg-brand-600 hover:text-white ${show ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'}`}>
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1"><Outlet /></main>
      <Footer />
      <BackToTop />
    </div>
  );
}
