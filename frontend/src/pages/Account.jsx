import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Gift, Truck, PackageCheck, Wallet, ArrowRight, Inbox } from 'lucide-react';
import { useT, money, useAgo } from '../i18n';
import { useStore, points } from '../store';
import { PageHero, StatusBadge, Progress, Stars, useTitle } from '../components/ui';

const GOAL = 100;

export default function Account() {
  const { t, lang } = useT();
  const ago = useAgo();
  const user = useStore((s) => s.user);
  const all = useStore((s) => s.parcels);
  const mine = all.filter((p) => p.owner === user.id);
  const [tab, setTab] = useState('all');
  useTitle(t('nav.account'));

  const pts = points(mine);
  const active = mine.filter((p) => p.status !== 'delivered');
  const delivered = mine.filter((p) => p.status === 'delivered');
  const spent = mine.reduce((a, p) => a + p.price, 0);
  const list = tab === 'active' ? active : tab === 'delivered' ? delivered : mine;

  return (
    <>
      <PageHero eyebrow={t('nav.account')} title={t('acc.hello', { n: user.name.split(' ')[0] })} lead={t('acc.lead')}>
        <Link to="/envoyer" className="btn mt-8 bg-peach-400 text-ink-900 hover:bg-peach-300"><Plus className="h-4 w-4" />{t('acc.send')}</Link>
      </PageHero>
      <section className="container-x relative z-10 -mt-10 pb-24">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="card relative overflow-hidden bg-gradient-to-br from-brand-600 to-brand-800 p-5 text-white ring-0 sm:col-span-2 lg:col-span-1">
            <Gift className="absolute -right-3 -top-3 h-20 w-20 text-white/10" />
            <p className="text-sm text-white/75">{t('acc.points')}</p>
            <p className="font-display text-4xl font-extrabold">{pts}</p>
            <div className="mt-3 h-2 rounded-full bg-white/20"><div className="h-2 rounded-full bg-peach-400" style={{ width: `${Math.min(100, ((pts % GOAL) / GOAL) * 100)}%` }} /></div>
            <p className="mt-2 text-xs text-white/75">{t('acc.next', { n: GOAL - (pts % GOAL) })}</p>
          </div>
          {[[Truck, t('acc.active'), active.length], [PackageCheck, t('acc.delivered'), delivered.length], [Wallet, t('acc.spent'), money(spent, lang)]].map(([Icon, k, v]) => (
            <div key={k} className="card p-5">
              <Icon className="h-5 w-5 text-brand-600" />
              <p className="mt-3 text-sm text-ink-500">{k}</p>
              <p className="font-display text-2xl font-bold text-ink-900">{v}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {[['all', t('acc.all'), mine.length], ['active', t('acc.active'), active.length], ['delivered', t('acc.delivered'), delivered.length]].map(([k, label, n]) => (
            <button key={k} onClick={() => setTab(k)} className={`chip px-4 py-2 text-sm ${tab === k ? 'bg-ink-900 text-white' : 'bg-ink-100/70 text-ink-700 hover:bg-ink-100'}`}>{label}<span className="opacity-60">{n}</span></button>
          ))}
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {list.length === 0 && (
            <div className="card col-span-full p-10 text-center text-ink-500"><Inbox className="mx-auto mb-3 h-10 w-10 text-ink-300" />{t('acc.empty')}
              <div className="mt-5"><Link to="/envoyer" className="btn-primary">{t('acc.send')}</Link></div></div>
          )}
          {list.map((p) => (
            <Link key={p.code} to={`/suivi/${p.code}`} className="card group block p-5 transition hover:-translate-y-0.5 hover:ring-ink-300">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-sm font-bold text-ink-900">{p.code}</p>
                  <p className="mt-1 text-sm text-ink-500">{p.from} → {p.to} · {p.receiver.name}</p>
                </div>
                <StatusBadge status={p.status} />
              </div>
              <div className="mt-4"><Progress status={p.status} /></div>
              <div className="mt-4 flex items-center justify-between text-xs text-ink-500">
                <span>{ago(p.history[p.history.length - 1].at)} · {money(p.price, lang)}</span>
                {p.status === 'delivered' && p.rating ? <Stars value={p.rating} size="h-4 w-4" /> : <span className="inline-flex items-center gap-1 font-semibold text-brand-600">{t('acc.open')}<ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" /></span>}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
