import { Link } from 'react-router-dom';
import { ArrowRight, Home as HomeIcon, Banknote, ShieldAlert, Building2, Check } from 'lucide-react';
import { useT, money } from '../i18n';
import { SERVICES, SIZES } from '../store';
import { PageHero, Reveal, SectionHead, useTitle } from '../components/ui';
import { SERVICE_ICON } from './Home';

export default function Services() {
  const { t, lang } = useT();
  useTitle(t('nav.services'));
  const extraIcons = [HomeIcon, Banknote, ShieldAlert, Building2];
  return (
    <>
      <PageHero eyebrow={t('svc.eyebrow')} title={t('svc.title')} lead={t('cta.lead')} />
      <section className="container-x relative z-10 -mt-10 pb-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {Object.keys(SERVICES).map((k, i) => {
            const Icon = SERVICE_ICON[k];
            const [name, desc] = t(`svc.${k}`);
            return (
              <Reveal key={k} delay={i * 90}>
                <div className="card h-full p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600"><Icon className="h-6 w-6" /></span>
                  <h2 className="mt-5 text-2xl font-bold text-ink-900">{name}</h2>
                  <p className="mt-1 text-ink-500">{desc}</p>
                  <ul className="mt-6 space-y-2 text-sm text-ink-700">
                    <li className="flex gap-2"><Check className="h-4 w-4 text-emerald-600" />{t(`svc.days.${k}`)}</li>
                    {Object.keys(SIZES).map((s) => <li key={s} className="flex gap-2"><Check className="h-4 w-4 text-emerald-600" />{t(`send.sizes.${s}`)[0]} ({s}) : {money(SERVICES[k].base + SIZES[s], lang)}</li>)}
                  </ul>
                  <Link to={`/envoyer?service=${k}`} className="btn-primary mt-7 w-full">{t('hero.send')}<ArrowRight className="h-4 w-4" /></Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
      <section className="bg-ink-100/40 py-20">
        <div className="container-x">
          <SectionHead eyebrow={t('svc.eyebrow')} title={t('why.title')} />
          <div className="grid gap-5 sm:grid-cols-2">
            {t('svc.extras').map(([title, text], i) => {
              const Icon = extraIcons[i];
              return (
                <Reveal key={title} delay={i * 70}>
                  <div className="card flex h-full gap-4 p-6">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-peach-100 text-peach-500"><Icon className="h-6 w-6" /></span>
                    <div><h3 className="text-lg font-bold text-ink-900">{title}</h3><p className="mt-1 text-sm text-ink-500">{text}</p></div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
