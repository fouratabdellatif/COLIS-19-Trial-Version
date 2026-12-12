import { Link } from 'react-router-dom';
import { PackageSearch } from 'lucide-react';
import { useT } from '../i18n';
import { useTitle } from '../components/ui';

export default function NotFound() {
  const { t } = useT();
  useTitle(t('nf.title'));
  return (
    <section className="grid min-h-screen place-items-center bg-ink-900 px-5 text-center text-white">
      <div>
        <PackageSearch className="mx-auto h-16 w-16 text-peach-400" />
        <p className="mt-6 font-display text-7xl font-extrabold">404</p>
        <h1 className="mt-2 text-2xl font-bold">{t('nf.title')}</h1>
        <p className="mt-2 text-ink-300">{t('nf.lead')}</p>
        <Link to="/" className="btn mt-8 bg-white text-ink-900 hover:bg-peach-100">{t('nf.home')}</Link>
      </div>
    </section>
  );
}
