import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Copy, PartyPopper, MapPin, Info, Star } from 'lucide-react';
import { useT, money } from '../i18n';
import { CITIES, SERVICES, SIZES, quote, actions, useStore } from '../store';
import { PageHero, useTitle } from '../components/ui';
import { SERVICE_ICON } from './Home';

function Field({ label, error, children, id }) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs font-medium text-brand-500">{error}</p>}
    </div>
  );
}

function CitySelect({ id, value, onChange, t }) {
  return (
    <div className="relative">
      <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300" />
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="input appearance-none pl-10">
        <option value="">{t('send.pick')}</option>
        {[...CITIES].sort((a, b) => a.localeCompare(b, 'fr')).map((c) => <option key={c}>{c}</option>)}
      </select>
    </div>
  );
}

export default function Send() {
  const { t, lang } = useT();
  useTitle(t('send.title'));
  const user = useStore((s) => s.user);
  const [params] = useSearchParams();
  const [step, setStep] = useState(0);
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(null);
  const [copied, setCopied] = useState(false);
  const initial = {
    from: user?.city || '', to: '', service: SERVICES[params.get('service')] ? params.get('service') : 'standard',
    size: 'S', weight: 1, fragile: false, cod: '',
    senderName: user?.role === 'client' ? user.name : '', senderAddress: '', receiverName: '', receiverAddress: '',
  };
  const [f, setF] = useState(initial);
  const set = (k) => (v) => setF((x) => ({ ...x, [k]: v?.target ? (v.target.type === 'checkbox' ? v.target.checked : v.target.value) : v }));
  const q = useMemo(() => quote(f), [f]);

  const errors = {
    0: { from: !f.from && t('send.req'), to: !f.to && t('send.req') },
    1: { weight: !(Number(f.weight) > 0 && Number(f.weight) <= 30) && '0.1 – 30 kg' },
    2: { senderName: !f.senderName.trim() && t('send.req'), receiverName: !f.receiverName.trim() && t('send.req'), receiverAddress: !f.receiverAddress.trim() && t('send.req') },
  };
  const stepOk = (s) => !Object.values(errors[s]).some(Boolean);
  const err = (k) => tried && errors[step][k];

  const next = () => {
    if (!stepOk(step)) { setTried(true); return; }
    setTried(false);
    if (step < 2) setStep(step + 1);
    else { setDone(actions.createParcel(f)); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  };

  const eta = q.days[1] === 0 ? t('send.today') : q.days[1] === 1 ? t('send.tomorrow') : t('send.inDays', { a: q.days[0], b: q.days[1] });

  if (done) {
    return (
      <>
        <PageHero title={t('send.done')} lead={t('send.doneLead')} />
        <section className="container-x relative z-10 -mt-10 pb-24">
          <div className="card mx-auto max-w-xl p-8 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600"><PartyPopper className="h-8 w-8" /></span>
            <p className="mt-6 text-sm text-ink-500">{done.from} → {done.to} · {t(`svc.${done.service}`)[0]} · {money(done.price, lang)}</p>
            <div className="mt-4 flex items-center justify-center gap-3">
              <span className="rounded-xl bg-ink-100/70 px-5 py-3 font-mono text-2xl font-bold tracking-wider text-ink-900">{done.code}</span>
              <button className="btn-light px-3" onClick={() => { navigator.clipboard?.writeText(done.code); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>
                {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}{copied ? t('send.copied') : t('send.copy')}
              </button>
            </div>
            {user?.role === 'client' && <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-peach-500"><Star className="h-4 w-4" />{t('send.pts', { n: Math.floor(done.price) })}</p>}
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <Link to={`/suivi/${done.code}`} className="btn-primary">{t('send.trackIt')}<ArrowRight className="h-4 w-4" /></Link>
              <button className="btn-light" onClick={() => { setDone(null); setStep(0); setF(initial); }}>{t('send.another')}</button>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero eyebrow={t('nav.send')} title={t('send.title')} lead={t('send.lead')} />
      <section className="container-x relative z-10 -mt-10 grid gap-8 pb-24 lg:grid-cols-[1fr_22rem] lg:items-start">
        <div className="card p-6 sm:p-8">
          <ol className="mb-8 grid grid-cols-3 gap-2">
            {t('send.steps').map((label, i) => (
              <li key={label}>
                <button type="button" disabled={i > step} onClick={() => setStep(i)} className="w-full text-left">
                  <span className={`block h-1.5 rounded-full ${i <= step ? 'bg-brand-600' : 'bg-ink-100'}`} />
                  <span className={`mt-2 block text-xs font-semibold sm:text-sm ${i === step ? 'text-ink-900' : 'text-ink-300'}`}><span className="mr-1">{i + 1}.</span>{label}</span>
                </button>
              </li>
            ))}
          </ol>

          <form onSubmit={(e) => { e.preventDefault(); next(); }} noValidate>
            {step === 0 && (
              <div className="space-y-6">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="from" label={t('send.from')} error={err('from')}><CitySelect id="from" value={f.from} onChange={set('from')} t={t} /></Field>
                  <Field id="to" label={t('send.to')} error={err('to')}><CitySelect id="to" value={f.to} onChange={set('to')} t={t} /></Field>
                </div>
                <fieldset>
                  <legend className="label">{t('send.service')}</legend>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {Object.keys(SERVICES).map((k) => {
                      const Icon = SERVICE_ICON[k];
                      const on = f.service === k;
                      return (
                        <label key={k} className={`cursor-pointer rounded-xl p-4 ring-2 transition ${on ? 'bg-brand-50 ring-brand-600' : 'ring-ink-100 hover:ring-ink-300'}`}>
                          <input type="radio" name="service" value={k} checked={on} onChange={set('service')} className="sr-only" />
                          <Icon className={`h-5 w-5 ${on ? 'text-brand-600' : 'text-ink-500'}`} />
                          <span className="mt-2 block font-semibold text-ink-900">{t(`svc.${k}`)[0]}</span>
                          <span className="block text-xs text-ink-500">{t(`svc.days.${k}`)} · {money(SERVICES[k].base, lang)}+</span>
                        </label>
                      );
                    })}
                  </div>
                  {!q.sameDayOk && <p className="mt-3 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-800"><Info className="mt-0.5 h-4 w-4 shrink-0" />{t('send.noSameDay')}</p>}
                </fieldset>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-6">
                <fieldset>
                  <legend className="label">{t('send.size')}</legend>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {Object.keys(SIZES).map((k, i) => {
                      const on = f.size === k;
                      const [name, ex] = t(`send.sizes.${k}`);
                      return (
                        <label key={k} className={`cursor-pointer rounded-xl p-4 ring-2 transition ${on ? 'bg-brand-50 ring-brand-600' : 'ring-ink-100 hover:ring-ink-300'}`}>
                          <input type="radio" name="size" value={k} checked={on} onChange={set('size')} className="sr-only" />
                          <span className="grid h-10 place-items-end">
                            <span className={`rounded-md border-2 ${on ? 'border-brand-600 bg-brand-100' : 'border-ink-300 bg-ink-100'}`} style={{ width: 18 + i * 12, height: 12 + i * 12 }} />
                          </span>
                          <span className="mt-2 block font-semibold text-ink-900">{name} · {k}</span>
                          <span className="block text-xs text-ink-500">{ex}{SIZES[k] ? ` · +${money(SIZES[k], lang)}` : ''}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="weight" label={t('send.weight')} error={err('weight')}>
                    <input id="weight" type="number" min="0.1" max="30" step="0.1" value={f.weight} onChange={set('weight')} className="input" />
                  </Field>
                  <Field id="cod" label={t('send.cod')}>
                    <input id="cod" type="number" min="0" step="1" value={f.cod} onChange={set('cod')} className="input" placeholder="0" />
                  </Field>
                </div>
                <label className="flex cursor-pointer items-center gap-3 rounded-xl p-4 ring-1 ring-ink-100">
                  <input type="checkbox" checked={f.fragile} onChange={set('fragile')} className="h-5 w-5 rounded border-ink-300 text-brand-600 focus:ring-brand-500" />
                  <span className="text-sm font-medium text-ink-800">{t('send.fragile')}</span>
                </label>
              </div>
            )}

            {step === 2 && (
              <div className="grid gap-8 sm:grid-cols-2">
                {[['sender', 'senderName', 'senderAddress', f.from], ['receiver', 'receiverName', 'receiverAddress', f.to]].map(([who, nk, ak, city]) => (
                  <fieldset key={who} className="space-y-4">
                    <legend className="mb-2 flex items-center gap-2 font-display text-lg font-bold text-ink-900">{t(`send.${who}`)} <span className="chip bg-ink-100 text-ink-500">{city}</span></legend>
                    <Field id={nk} label={t('send.name')} error={err(nk)}><input id={nk} value={f[nk]} onChange={set(nk)} className="input" autoComplete="name" /></Field>
                    <Field id={ak} label={t('send.address')} error={err(ak)}><textarea id={ak} rows={3} value={f[ak]} onChange={set(ak)} className="input resize-none" /></Field>
                  </fieldset>
                ))}
              </div>
            )}

            <div className="mt-10 flex items-center justify-between gap-3">
              {step > 0 ? <button type="button" onClick={() => { setTried(false); setStep(step - 1); }} className="btn-ghost"><ArrowLeft className="h-4 w-4" />{t('send.back')}</button> : <span />}
              <button className="btn-primary px-6">{step < 2 ? t('send.next') : t('send.confirm')}{step < 2 ? <ArrowRight className="h-4 w-4" /> : <Check className="h-4 w-4" />}</button>
            </div>
          </form>
        </div>

        <aside className="card sticky top-24 p-6">
          <p className="font-display text-lg font-bold text-ink-900">{t('send.summary')}</p>
          <p className="mt-1 text-sm text-ink-500">{f.from || '—'} → {f.to || '—'}</p>
          <dl className="mt-5 space-y-2.5 text-sm">
            {q.lines.map(([k, v]) => (
              <div key={k} className="flex justify-between"><dt className="text-ink-500">{t(`send.lines.${k}`)}</dt><dd className="font-medium text-ink-800">{money(v, lang)}</dd></div>
            ))}
          </dl>
          <div className="mt-5 flex items-end justify-between border-t border-dashed border-ink-100 pt-5">
            <span className="font-semibold text-ink-900">{t('send.total')}</span>
            <span key={q.total} className="font-display text-3xl font-extrabold text-brand-600 transition">{money(q.total, lang)}</span>
          </div>
          <div className="mt-5 rounded-xl bg-ink-100/50 p-4 text-sm">
            <p className="text-ink-500">{t('send.eta')}</p>
            <p className="font-semibold text-ink-900">{eta}</p>
          </div>
          {user?.role === 'client'
            ? <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-peach-500"><Star className="h-4 w-4" />{t('send.pts', { n: Math.floor(q.total) })}</p>
            : <p className="mt-4 text-xs text-ink-500"><Link to="/connexion" className="font-semibold text-brand-600 hover:underline">{t('nav.signIn')}</Link> · {t('send.guestHint')}</p>}
        </aside>
      </section>
    </>
  );
}
