import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, User, LayoutDashboard, ShieldCheck } from 'lucide-react';
import { useT } from '../i18n';
import { CITIES, actions } from '../store';
import { Logo, useTitle } from '../components/ui';

export default function Auth() {
  const { t } = useT();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [mode, setMode] = useState('in');
  // Shareable demo links: /connexion?demo=client or /connexion?demo=staff
  useEffect(() => {
    const role = params.get('demo');
    if (role === 'client' || role === 'staff') { actions.demo(role); navigate(role === 'staff' ? '/back-office' : '/compte', { replace: true }); }
  }, [params, navigate]);
  const [f, setF] = useState({ name: '', email: '', city: 'Tunis', password: '' });
  const [error, setError] = useState('');
  useTitle(mode === 'in' ? t('auth.in') : t('auth.up'));
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    setError('');
    if (mode === 'up') { actions.signUp(f); navigate('/compte'); return; }
    if (actions.signIn(f.email)) navigate('/compte');
    else setError(t('auth.unknown'));
  };
  const demo = (role) => { actions.demo(role); navigate(role === 'staff' ? '/back-office' : '/compte'); };

  return (
    <section className="relative grid min-h-screen bg-ink-900 pt-16 sm:pt-20 lg:grid-cols-2">
      <div className="relative hidden overflow-hidden p-14 text-white lg:flex lg:flex-col lg:justify-center">
        <div className="pointer-events-none absolute -left-20 top-20 h-80 w-80 rounded-full bg-brand-600/40 blur-3xl" />
        <div className="relative max-w-md">
          <Logo light />
          <h1 className="mt-8 text-4xl font-extrabold leading-tight">{t('hero.title1')} <span className="text-peach-400">{t('hero.title2')}</span></h1>
          <ul className="mt-8 space-y-4">
            {t('auth.perks').map((p) => <li key={p} className="flex items-center gap-3 text-ink-100"><CheckCircle2 className="h-5 w-5 text-peach-400" />{p}</li>)}
          </ul>
        </div>
      </div>
      <div className="flex items-center justify-center bg-white px-5 py-14 lg:rounded-l-[2.5rem]">
        <div className="w-full max-w-sm">
          <h2 className="text-3xl font-bold text-ink-900">{mode === 'in' ? t('auth.in') : t('auth.up')}</h2>
          <div className="mt-6 grid gap-2">
            <button onClick={() => demo('client')} className="btn bg-peach-100 text-ink-900 hover:bg-peach-300"><User className="h-4 w-4" />{t('auth.demo')}</button>
            <button onClick={() => demo('staff')} className="btn-light"><LayoutDashboard className="h-4 w-4" />{t('auth.demoStaff')}</button>
          </div>
          <div className="my-6 flex items-center gap-3 text-xs uppercase text-ink-300"><span className="h-px flex-1 bg-ink-100" />{t('auth.or')}<span className="h-px flex-1 bg-ink-100" /></div>
          <form onSubmit={submit} className="space-y-4">
            {mode === 'up' && (
              <>
                <div><label htmlFor="name" className="label">{t('auth.name')}</label><input id="name" required value={f.name} onChange={set('name')} className="input" autoComplete="name" /></div>
                <div><label htmlFor="city" className="label">{t('auth.city')}</label>
                  <select id="city" value={f.city} onChange={set('city')} className="input">{[...CITIES].sort((a, b) => a.localeCompare(b, 'fr')).map((c) => <option key={c}>{c}</option>)}</select></div>
              </>
            )}
            <div><label htmlFor="email" className="label">{t('auth.email')}</label><input id="email" type="email" required value={f.email} onChange={set('email')} className="input" autoComplete="email" /></div>
            <div><label htmlFor="password" className="label">{t('auth.password')}</label><input id="password" type="password" required minLength={6} value={f.password} onChange={set('password')} className="input" autoComplete={mode === 'in' ? 'current-password' : 'new-password'} /></div>
            {error && <p role="alert" className="rounded-xl bg-brand-50 p-3 text-sm text-brand-700">{error}</p>}
            <button className="btn-primary w-full">{mode === 'in' ? t('auth.in') : t('auth.up')}</button>
          </form>
          <p className="mt-5 text-center text-sm text-ink-500">
            {mode === 'in' ? t('auth.noAccount') : t('auth.haveAccount')}{' '}
            <button onClick={() => { setMode(mode === 'in' ? 'up' : 'in'); setError(''); }} className="font-semibold text-brand-600 hover:underline">{mode === 'in' ? t('auth.up') : t('auth.in')}</button>
          </p>
          <p className="mt-8 flex gap-2 rounded-xl bg-ink-100/50 p-3 text-xs text-ink-500"><ShieldCheck className="h-4 w-4 shrink-0 text-ink-500" />{t('auth.note')}</p>
        </div>
      </div>
    </section>
  );
}
