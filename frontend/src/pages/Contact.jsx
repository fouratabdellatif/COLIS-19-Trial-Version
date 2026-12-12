import { useState } from 'react';
import { MapPin, Clock, MessageCircle, CheckCircle2, Send } from 'lucide-react';
import { useT } from '../i18n';
import { PageHero, useTitle } from '../components/ui';

export default function Contact() {
  const { t } = useT();
  useTitle(t('nav.contact'));
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero eyebrow={t('contact.eyebrow')} title={t('contact.title')} lead={t('contact.lead')} />
      <section className="container-x relative z-10 -mt-10 grid gap-8 pb-24 lg:grid-cols-[1fr_20rem]">
        <div className="card p-6 sm:p-8">
          {sent ? (
            <div className="py-12 text-center">
              <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" />
              <p className="mx-auto mt-4 max-w-sm text-ink-700">{t('contact.sent')}</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="c-name" className="label">{t('contact.name')}</label><input id="c-name" required className="input" autoComplete="name" /></div>
              <div><label htmlFor="c-email" className="label">{t('contact.email')}</label><input id="c-email" type="email" required className="input" autoComplete="email" /></div>
              <div className="sm:col-span-2"><label htmlFor="c-topic" className="label">{t('contact.topic')}</label>
                <select id="c-topic" className="input">{t('contact.topics').map((x) => <option key={x}>{x}</option>)}</select></div>
              <div className="sm:col-span-2"><label htmlFor="c-msg" className="label">{t('contact.msg')}</label><textarea id="c-msg" required rows={6} className="input resize-none" /></div>
              <div className="sm:col-span-2"><button className="btn-primary px-6"><Send className="h-4 w-4" />{t('contact.send')}</button></div>
            </form>
          )}
        </div>
        <aside className="space-y-4">
          {[[MapPin, t('contact.where')], [Clock, t('contact.hours')], [MessageCircle, t('auth.note')]].map(([Icon, v], i) => (
            <div key={i} className="card flex gap-4 p-5"><Icon className="h-5 w-5 shrink-0 text-brand-600" /><p className="text-sm text-ink-700">{v}</p></div>
          ))}
        </aside>
      </section>
    </>
  );
}
