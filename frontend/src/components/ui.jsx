import { useEffect, useRef, useState } from 'react';
import { Check, Package, Truck, Warehouse, Home as HomeIcon, ClipboardList } from 'lucide-react';
import { STATUSES } from '../store';
import { useT, useAgo } from '../i18n';

export function Logo({ light = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display text-xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-ink-800'} ${className}`}>
      <svg viewBox="0 0 64 64" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#82171f" />
        <path d="M32 13 50 23v18L32 51 14 41V23z" fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
        <path d="M14 23l18 10 18-10M32 33v18" fill="none" stroke="#f0a672" strokeWidth="4" strokeLinejoin="round" />
      </svg>
      COLIS<span className="text-peach-400">-19</span>
    </span>
  );
}

// Fades children in when they scroll into view.
export function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setShown(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      className={`transition duration-700 ease-out motion-reduce:transition-none ${shown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'} ${className}`}>
      {children}
    </div>
  );
}

export function SectionHead({ eyebrow, title, lead, center = true }) {
  return (
    <div className={`mb-12 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold text-ink-900 sm:text-4xl">{title}</h2>
      {lead && <p className="mt-4 text-ink-500">{lead}</p>}
    </div>
  );
}

const STATUS_STYLE = {
  created: 'bg-ink-100 text-ink-700',
  picked: 'bg-peach-100 text-peach-500',
  hub: 'bg-amber-50 text-amber-700',
  out: 'bg-blue-50 text-blue-700',
  delivered: 'bg-emerald-50 text-emerald-700',
};
export const STATUS_ICON = { created: ClipboardList, picked: Package, hub: Warehouse, out: Truck, delivered: HomeIcon };

export function StatusBadge({ status }) {
  const { t } = useT();
  const Icon = STATUS_ICON[status];
  return <span className={`chip ${STATUS_STYLE[status]}`}><Icon className="h-3.5 w-3.5" />{t(`track.status.${status}`)}</span>;
}

export function Progress({ status }) {
  const i = STATUSES.indexOf(status);
  return (
    <div className="flex gap-1" aria-hidden="true">
      {STATUSES.map((s, k) => <span key={s} className={`h-1.5 flex-1 rounded-full ${k <= i ? (status === 'delivered' ? 'bg-emerald-500' : 'bg-brand-600') : 'bg-ink-100'}`} />)}
    </div>
  );
}

export function Timeline({ parcel }) {
  const { t } = useT();
  const ago = useAgo();
  const idx = STATUSES.indexOf(parcel.status);
  return (
    <ol className="relative">
      {STATUSES.map((s, k) => {
        const h = parcel.history.find((x) => x.status === s);
        const done = k <= idx;
        const current = k === idx && s !== 'delivered';
        const Icon = STATUS_ICON[s];
        return (
          <li key={s} className="relative flex gap-4 pb-7 last:pb-0">
            {k < STATUSES.length - 1 && <span className={`absolute left-5 top-11 h-[calc(100%-2.75rem)] w-0.5 ${k < idx ? 'bg-brand-600' : 'bg-ink-100'}`} />}
            <span className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full ${done ? 'bg-brand-600 text-white' : 'bg-ink-100 text-ink-300'} ${current ? 'ring-4 ring-brand-100' : ''}`}>
              {done && !current ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
              {current && <span className="absolute inset-0 animate-ping rounded-full bg-brand-400 opacity-30 motion-reduce:hidden" />}
            </span>
            <div className="pt-1.5">
              <p className={`font-semibold ${done ? 'text-ink-900' : 'text-ink-300'}`}>{t(`track.status.${s}`)}</p>
              <p className={`text-sm ${done ? 'text-ink-500' : 'text-ink-300'}`}>{t(`track.statusSub.${s}`)}</p>
              {h && <p className="mt-1 text-xs font-medium text-ink-300">{new Date(h.at).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })} · {ago(h.at)}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function Stars({ value = 0, onRate, size = 'h-6 w-6' }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" disabled={!onRate} onClick={() => onRate?.(n)} onMouseEnter={() => onRate && setHover(n)}
          aria-label={`${n}/5`} className="disabled:cursor-default">
          <svg viewBox="0 0 24 24" className={`${size} transition ${(hover || value) >= n ? 'fill-peach-400 text-peach-400' : 'fill-ink-100 text-ink-100'}`}>
            <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
          </svg>
        </button>
      ))}
    </div>
  );
}

export function PageHero({ eyebrow, title, lead, children }) {
  return (
    <section className="relative overflow-hidden bg-ink-900 pb-16 pt-32 text-white sm:pb-20 sm:pt-36">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-600/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-peach-400/20 blur-3xl" />
      <div className="container-x relative">
        {eyebrow && <p className="text-xs font-bold uppercase tracking-[.18em] text-peach-300">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold sm:text-5xl">{title}</h1>
        {lead && <p className="mt-4 max-w-2xl text-lg text-ink-300">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function useTitle(title) {
  useEffect(() => { document.title = title ? `${title} | COLIS-19` : 'COLIS-19 | Livraison de colis partout en Tunisie'; }, [title]);
}
