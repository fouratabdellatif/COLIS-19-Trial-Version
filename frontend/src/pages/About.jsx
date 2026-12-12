import { Link } from 'react-router-dom';
import { Gauge, ShieldCheck, CalendarCheck, BadgeCheck, HeartHandshake, Briefcase, ArrowRight } from 'lucide-react';
import { useT } from '../i18n';
import { PageHero, Reveal, useTitle } from '../components/ui';

export default function About() {
  const { t } = useT();
  useTitle(t('nav.about'));
  const icons = [Gauge, ShieldCheck, CalendarCheck, BadgeCheck, HeartHandshake];
  return (
    <>
      <PageHero eyebrow={t('about.eyebrow')} title={t('about.title')} />
      <section className="container-x grid gap-12 py-20 lg:grid-cols-2 lg:items-center">
        <div className="space-y-5 text-lg text-ink-700">
          <p>{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
          <div className="grid grid-cols-3 gap-4 pt-4">
            {[['2021', '🇹🇳'], ['24', t('hero.s1')], ['4.8/5', t('hero.s3')]].map(([n, l]) => (
              <div key={n} className="rounded-2xl bg-ink-100/50 p-4"><p className="font-display text-2xl font-bold text-brand-600">{n}</p><p className="text-xs text-ink-500">{l}</p></div>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow">{t('about.values')}</p>
          <ul className="mt-5 space-y-3">
            {t('why.items').map(([title, text], i) => {
              const Icon = icons[i];
              return (
                <Reveal key={title} delay={i * 60}>
                  <li className="card flex items-center gap-4 p-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600"><Icon className="h-5 w-5" /></span>
                    <span><span className="block font-semibold text-ink-900">{title}</span><span className="text-sm text-ink-500">{text}</span></span>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>
      <section className="container-x pb-24">
        <div className="flex flex-col items-start gap-6 rounded-3xl bg-ink-900 p-8 text-white sm:flex-row sm:items-center sm:p-12">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-peach-400 text-ink-900"><Briefcase className="h-7 w-7" /></span>
          <div className="flex-1"><h2 className="text-2xl font-bold">{t('about.careers')}</h2><p className="mt-1 text-ink-300">{t('about.careersLead')}</p></div>
          <Link to="/contact" className="btn bg-white text-ink-900 hover:bg-peach-100">{t('about.apply')}<ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </>
  );
}
