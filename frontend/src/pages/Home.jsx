import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, UserPlus, MousePointerClick, MapPinned, Gift, Package, Zap, Timer, Gauge, ShieldCheck, CalendarCheck, BadgeCheck, HeartHandshake, Quote, Truck } from 'lucide-react';
import { useT, money } from '../i18n';
import { SERVICES } from '../store';
import { Reveal, SectionHead, Stars, useTitle } from '../components/ui';


export const SERVICE_ICON = { standard: Package, express: Zap, sameday: Timer };

function TrackBox({ big }) {
  const { t } = useT();
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  return (
    <form onSubmit={(e) => { e.preventDefault(); navigate(`/suivi/${encodeURIComponent(code.trim().toUpperCase())}`); }}
      className={`flex w-full gap-2 rounded-2xl bg-white p-2 shadow-soft ${big ? 'max-w-lg' : ''}`}>
      <label htmlFor="track-home" className="sr-only">{t('hero.trackPh')}</label>
      <div className="flex min-w-0 flex-1 items-center gap-2 pl-3">
        <Search className="h-5 w-5 shrink-0 text-ink-300" />
        <input id="track-home" value={code} onChange={(e) => setCode(e.target.value)} placeholder={t('hero.trackPh')}
          className="w-full min-w-0 border-0 bg-transparent py-2 text-sm text-ink-800 placeholder:text-ink-300 focus:outline-none focus:ring-0" />
      </div>
      <button className="btn-primary px-4" disabled={!code.trim()}>{t('hero.track')}</button>
    </form>
  );
}

function HeroVisual() {
  const { t } = useT();
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute inset-0 -z-10 translate-x-6 translate-y-6 rounded-[2rem] bg-peach-400/30" />
      <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-600 to-brand-800 p-6 shadow-2xl">
        {/* Route illustration */}
        <svg viewBox="0 0 320 200" className="w-full" aria-hidden="true">
          <defs><linearGradient id="road" x1="0" x2="1"><stop offset="0" stopColor="#f0a672" /><stop offset="1" stopColor="#fff" /></linearGradient></defs>
          <path d="M30 160 C 90 160, 90 60, 160 80 S 250 40, 290 40" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="14" strokeLinecap="round" />
          <path d="M30 160 C 90 160, 90 60, 160 80 S 250 40, 290 40" fill="none" stroke="url(#road)" strokeWidth="3" strokeDasharray="6 8" strokeLinecap="round" />
          <circle cx="30" cy="160" r="9" fill="#fff" /><circle cx="30" cy="160" r="4" fill="#82171f" />
          <g transform="translate(276 14)"><path d="M14 0C6 0 0 6 0 14c0 10 14 24 14 24s14-14 14-24C28 6 22 0 14 0z" fill="#f0a672" /><circle cx="14" cy="14" r="5" fill="#82171f" /></g>
          <text x="22" y="190" fill="rgba(255,255,255,.7)" fontSize="12" fontFamily="Inter">Tunis</text>
          <text x="262" y="72" fill="rgba(255,255,255,.7)" fontSize="12" fontFamily="Inter">Sousse</text>
          <g transform="translate(140 58)"><g className="animate-floaty motion-reduce:animate-none">
            <rect width="44" height="40" rx="8" fill="#fff" /><path d="M22 6v28M8 14h28" stroke="#f0a672" strokeWidth="3" /><rect x="0" y="0" width="44" height="40" rx="8" fill="none" stroke="#1c2237" strokeOpacity=".08" />
          </g></g>
        </svg>
        <div className="mt-4 rounded-2xl bg-white p-4">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600"><Truck className="h-5 w-5" /></span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-ink-900">{t('hero.card')}</p>
              <p className="truncate text-xs text-ink-500">{t('hero.cardSub')}</p>
            </div>
            <span className="chip bg-blue-50 text-blue-700">C19-2048</span>
          </div>
          <div className="mt-4 flex gap-1">{[1, 1, 1, 1, 0].map((on, i) => <span key={i} className={`h-1.5 flex-1 rounded-full ${on ? 'bg-brand-600' : 'bg-ink-100'}`} />)}</div>
        </div>
      </div>
      <div className="absolute -right-4 -top-5 hidden rounded-2xl bg-white px-4 py-3 shadow-soft sm:block">
        <p className="text-xs text-ink-500">+12 pts</p><p className="font-display text-lg font-bold text-brand-600">248 pts</p>
      </div>
    </div>
  );
}

export default function Home() {
  const { t, lang } = useT();
  useTitle('');
  const stats = [['24', t('hero.s1')], ['98%', t('hero.s2')], ['4.8/5', t('hero.s3')]];
  const howIcons = [UserPlus, MousePointerClick, MapPinned, Gift];
  const whyIcons = [Gauge, ShieldCheck, CalendarCheck, BadgeCheck, HeartHandshake];

  return (
    <>
      <section className="relative overflow-hidden bg-ink-900 pb-20 pt-28 text-white sm:pt-36 lg:pb-28">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-brand-600/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-peach-400/15 blur-3xl" />
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-peach-300 ring-1 ring-white/10">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />{t('hero.eyebrow')}
            </p>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] sm:text-6xl">
              {t('hero.title1')} <span className="text-peach-400">{t('hero.title2')}</span> {t('hero.title3')}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink-300">{t('hero.lead')}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/envoyer" className="btn-primary bg-peach-400 px-6 text-ink-900 hover:bg-peach-300">{t('hero.send')}<ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="mt-5"><TrackBox big /></div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-6">
              {stats.map(([n, l]) => <div key={l}><dt className="sr-only">{l}</dt><dd className="font-display text-2xl font-bold text-white sm:text-3xl">{n}</dd><p className="text-xs text-ink-300">{l}</p></div>)}
            </dl>
          </div>
          <HeroVisual />
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHead eyebrow={t('how.eyebrow')} title={t('how.title')} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t('how.steps').map(([title, text], i) => {
              const Icon = howIcons[i];
              return (
                <Reveal key={title} delay={i * 90}>
                  <div className="card group h-full p-6 transition hover:-translate-y-1">
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white"><Icon className="h-6 w-6" /></span>
                      <span className="font-display text-4xl font-extrabold text-ink-100">0{i + 1}</span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-ink-900">{title}</h3>
                    <p className="mt-2 text-sm text-ink-500">{text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-ink-100/40 py-20 sm:py-28">
        <div className="container-x">
          <SectionHead eyebrow={t('svc.eyebrow')} title={t('svc.title')} />
          <div className="grid gap-6 lg:grid-cols-3">
            {Object.keys(SERVICES).map((k, i) => {
              const Icon = SERVICE_ICON[k];
              const [name, desc] = t(`svc.${k}`);
              const featured = k === 'express';
              return (
                <Reveal key={k} delay={i * 90}>
                  <div className={`relative h-full rounded-2xl p-7 ${featured ? 'bg-brand-600 text-white shadow-2xl lg:-translate-y-3' : 'card'}`}>
                    <span className={`grid h-12 w-12 place-items-center rounded-xl ${featured ? 'bg-white/15' : 'bg-peach-100 text-peach-500'}`}><Icon className="h-6 w-6" /></span>
                    <h3 className="mt-5 text-xl font-bold">{name}</h3>
                    <p className={`mt-1 text-sm ${featured ? 'text-white/75' : 'text-ink-500'}`}>{desc}</p>
                    <p className="mt-6 text-sm">{t('svc.from')} <span className="font-display text-3xl font-bold">{money(SERVICES[k].base, lang)}</span></p>
                    <p className={`mt-1 text-sm font-medium ${featured ? 'text-peach-300' : 'text-brand-600'}`}>{t(`svc.days.${k}`)}</p>
                    <Link to={`/envoyer?service=${k}`} className={`mt-6 w-full ${featured ? 'btn bg-white text-brand-700 hover:bg-peach-100' : 'btn-light'}`}>{t('hero.send')}<ArrowRight className="h-4 w-4" /></Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <SectionHead center={false} eyebrow={t('why.eyebrow')} title={t('why.title')} lead={t('about.p2')} />
          <div className="grid gap-4 sm:grid-cols-2">
            {t('why.items').map(([title, text], i) => {
              const Icon = whyIcons[i];
              return (
                <Reveal key={title} delay={i * 70} className={i === 4 ? 'sm:col-span-2' : ''}>
                  <div className="flex h-full gap-4 rounded-2xl p-5 ring-1 ring-ink-100">
                    <Icon className="h-6 w-6 shrink-0 text-brand-600" />
                    <div><h3 className="font-bold text-ink-900">{title}</h3><p className="mt-1 text-sm text-ink-500">{text}</p></div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-ink-900 py-20 text-white sm:py-28">
        <div className="container-x">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-peach-300">{t('testi.eyebrow')}</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">{t('testi.title')}</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {t('testi.items').map(([name, role, text], i) => (
              <Reveal key={name} delay={i * 90}>
                <figure className="flex h-full flex-col rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                  <Quote className="h-8 w-8 text-peach-400" />
                  <blockquote className="mt-4 flex-1 text-ink-100">{text}</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-600 font-bold">{name[0]}</span>
                    <span><span className="block font-semibold">{name}</span><span className="text-xs text-ink-300">{role}</span></span>
                    <span className="ml-auto"><Stars value={5} size="h-4 w-4" /></span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 px-6 py-14 text-center text-white sm:px-16">
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-peach-400/25 blur-2xl" />
            <h2 className="relative text-3xl font-bold sm:text-4xl">{t('cta.title')}</h2>
            <p className="relative mx-auto mt-3 max-w-xl text-white/80">{t('cta.lead')}</p>
            <Link to="/envoyer" className="btn relative mt-8 bg-white px-6 text-brand-700 hover:bg-peach-100">{t('cta.btn')}<ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
