import { createContext, useContext, useEffect, useState } from 'react';

const fr = {
  nav: { home: 'Accueil', send: 'Envoyer', track: 'Suivre', services: 'Services', about: 'À propos', contact: 'Contact', signIn: 'Se connecter', account: 'Mon espace', staff: 'Back-office', signOut: 'Se déconnecter' },
  hero: {
    eyebrow: 'Livraison partout en Tunisie',
    title1: 'Votre colis,', title2: 'entre vos mains', title3: 'où que vous soyez.',
    lead: 'Envoyez un colis en deux minutes, connaissez le prix tout de suite et suivez chaque étape jusqu’à la porte. Chaque envoi vous rapporte des points de fidélité.',
    send: 'Envoyer un colis', trackPh: 'Code de suivi, ex. C19-2048-7731', track: 'Suivre',
    s1: 'gouvernorats couverts', s2: 'livrés à temps', s3: 'note moyenne',
    card: 'En route vers Sousse', cardSub: 'Livreur : Walid · arrivée vers 16:30',
  },
  how: { eyebrow: 'Comment ça marche', title: 'Quatre étapes, zéro stress', steps: [
    ['Créez votre compte', 'Inscrivez-vous en 30 secondes pour garder vos envois et vos points.'],
    ['Demandez une livraison', 'Choisissez le service, voyez le prix exact avant de valider.'],
    ['Suivez vos livraisons', 'Chaque étape s’affiche en temps réel, du ramassage à la remise.'],
    ['Profitez de nos offres', 'Gagnez des points à chaque colis et échangez-les contre des envois.'],
  ] },
  svc: { eyebrow: 'Nos services', title: 'Le bon service pour chaque envoi', from: 'à partir de', days: { standard: '2 à 4 jours', express: 'Lendemain', sameday: 'Le jour même' },
    standard: ['Standard', 'Le meilleur prix pour tout le pays.'],
    express: ['Express', 'Livré le lendemain, partout en Tunisie.'],
    sameday: ['Jour même', 'Dans votre région, déposé avant 12:00.'],
    extras: [['Livraison à domicile', 'Ramassage et remise à l’adresse de votre choix.'], ['Paiement à la livraison', 'Le livreur encaisse pour vous, versé sous 48 h.'], ['Colis fragile', 'Emballage renforcé et manipulation soignée.'], ['Entreprises', 'Tarifs volume et tableau de bord pour les boutiques en ligne.']],
  },
  why: { eyebrow: 'Nos critères', title: 'Pourquoi nous faire confiance', items: [
    ['La rapidité', 'Des tournées optimisées chaque matin.'],
    ['La sécurité de vos colis', 'Chaque colis est scanné à chaque étape.'],
    ['Le respect de vos délais', 'Une date annoncée, une date tenue.'],
    ['Le professionnalisme', 'Des livreurs formés et identifiés.'],
    ['La confiance', 'Une note, un avis : on vous écoute.'],
  ] },
  testi: { eyebrow: 'Ils nous font confiance', title: 'Ce que disent nos clients', items: [
    ['Boutique Yasmine', 'Vente en ligne, Tunis', 'Depuis COLIS-19, mes clientes reçoivent leurs commandes le lendemain et je suis payée sous 48 h. Le suivi évite tous les appels.'],
    ['Monji Ben Tarek', 'Particulier, Sfax', 'J’ai envoyé un cadeau à ma fille à Bizerte : prix clair, livré en avance, et j’ai pu suivre chaque étape.'],
    ['Atelier Zitouna', 'Artisanat, Sousse', 'Nos céramiques arrivent intactes grâce à l’option fragile. Le service client répond vite.'],
  ] },
  cta: { title: 'Prêt à envoyer votre premier colis ?', lead: 'Le prix s’affiche avant de valider. Aucun compte nécessaire pour essayer.', btn: 'Calculer mon prix' },
  send: {
    title: 'Envoyer un colis', lead: 'Trois étapes. Le prix se met à jour à chaque choix.',
    steps: ['Trajet et service', 'Le colis', 'Expéditeur et destinataire'],
    from: 'Ville de départ', to: 'Ville d’arrivée', pick: 'Choisir une ville', service: 'Service',
    size: 'Taille', sizes: { S: ['Petit', 'Enveloppe, bijoux'], M: ['Moyen', 'Boîte à chaussures'], L: ['Grand', 'Carton de déménagement'] },
    weight: 'Poids (kg)', fragile: 'Colis fragile (+2 DT)', cod: 'Montant à encaisser à la livraison (DT, facultatif)',
    sender: 'Expéditeur', receiver: 'Destinataire', name: 'Nom et prénom', address: 'Adresse', phone: 'Téléphone',
    next: 'Continuer', back: 'Retour', confirm: 'Confirmer l’envoi',
    summary: 'Votre devis', lines: { base: 'Service', size: 'Taille', weight: 'Poids supplémentaire', distance: 'Distance', fragile: 'Option fragile' },
    total: 'Total', eta: 'Livraison estimée', today: 'aujourd’hui', tomorrow: 'demain', inDays: 'dans {a} à {b} jours',
    noSameDay: 'Le jour même n’existe qu’à l’intérieur d’une région : livré demain.',
    pts: '+{n} points de fidélité',
    done: 'Colis enregistré !', doneLead: 'Gardez ce code : il permet de suivre le colis à tout moment.', copy: 'Copier', copied: 'Copié', trackIt: 'Suivre ce colis', another: 'Envoyer un autre colis',
    req: 'Champ obligatoire', same: 'Choisissez deux villes', guestHint: 'Connectez-vous pour gagner des points sur cet envoi.',
  },
  track: {
    title: 'Suivre une livraison', lead: 'Entrez le code reçu à l’envoi. Essayez par exemple', search: 'Rechercher', notFound: 'Aucun colis avec ce code. Vérifiez qu’il ressemble à C19-0000-0000.',
    status: { created: 'Envoi enregistré', picked: 'Colis ramassé', hub: 'Au centre de tri', out: 'En cours de livraison', delivered: 'Livré' },
    statusSub: { created: 'Nous préparons le ramassage.', picked: 'Le livreur a récupéré le colis.', hub: 'Trié et prêt pour la tournée.', out: 'Le livreur est en route.', delivered: 'Remis au destinataire.' },
    eta: 'Arrivée prévue', courier: 'Livreur', service: 'Service', price: 'Prix', rate: 'Notez cette livraison', thanks: 'Merci pour votre avis !', share: 'Copier le lien',
  },
  auth: {
    in: 'Se connecter', up: 'Créer un compte', email: 'Adresse email', name: 'Nom et prénom', city: 'Ville', password: 'Mot de passe',
    noAccount: 'Pas encore de compte ?', haveAccount: 'Déjà inscrit ?', unknown: 'Aucun compte avec cette adresse sur cet appareil. Créez-en un, ou essayez la démo.',
    demo: 'Essayer l’espace client', demoStaff: 'Essayer le back-office', or: 'ou',
    note: 'Version de démonstration : vos données restent dans ce navigateur et ne sont envoyées nulle part.',
    perks: ['Tous vos envois au même endroit', 'Des points de fidélité à chaque colis', 'Notez vos livreurs'],
  },
  acc: {
    hello: 'Bonjour {n}', lead: 'Voici vos envois et vos points.', points: 'Points de fidélité', next: 'Encore {n} points pour un envoi standard offert',
    active: 'En cours', delivered: 'Livrés', spent: 'Dépensé', all: 'Tous', empty: 'Aucun envoi pour le moment.', send: 'Nouvel envoi', to: 'vers', open: 'Voir',
  },
  staff: {
    title: 'Back-office', lead: 'Vue de l’équipe : tous les colis, leur état et les livreurs.', total: 'Colis', transit: 'En transit', done: 'Livrés', revenue: 'Chiffre d’affaires',
    search: 'Rechercher un code, une ville, un nom…', advance: 'Étape suivante', byCity: 'Envois par ville de départ', rating: 'Note moyenne', reset: 'Réinitialiser la démo', none: 'Aucun colis trouvé.',
    cols: ['Code', 'Trajet', 'Client', 'Service', 'État', 'Prix', ''],
  },
  about: { eyebrow: 'À propos', title: 'Une jeune équipe tunisienne au service de vos colis', p1: 'COLIS-19 est née en 2021, en pleine pandémie, quand se faire livrer est devenu essentiel. Nous livrons partout en Tunisie avec une équipe jeune, disciplinée et motivée.', p2: 'Notre objectif : vous simplifier la vie, avec des prix clairs, un suivi honnête et des points de fidélité à chaque envoi, pour devenir votre premier livreur de confiance en Tunisie.', values: 'Nos valeurs', careers: 'Rejoignez-nous', careersLead: 'Nous recrutons des livreurs et des agents de tri dans tout le pays.', apply: 'Postuler' },
  contact: { eyebrow: 'Contact', title: 'Besoin d’aide ou d’informations ?', lead: 'Écrivez-nous, nous répondons dans les plus brefs délais.', hours: 'Lun – Sam : 9:00 – 18:00', where: 'Tunis, Tunisie', name: 'Nom et prénom', email: 'Adresse email', topic: 'Sujet', topics: ['Suivi d’un colis', 'Devenir client entreprise', 'Réclamation', 'Autre'], msg: 'Votre message', send: 'Envoyer le message', sent: 'Message bien reçu (démo) : nous vous répondrons très vite.' },
  footer: { tag: 'Livraison de colis rapide et sûre, partout en Tunisie.', links: 'Liens', help: 'Aide', demo: 'Projet de démonstration, conçu et développé par', rights: 'Tous droits réservés.' },
  nf: { title: 'Page introuvable', lead: 'Ce colis s’est égaré… mais pas vous.', home: 'Retour à l’accueil' },
  ago: { now: 'à l’instant', m: 'il y a {n} min', h: 'il y a {n} h', d: 'il y a {n} j' },
};

const en = {
  nav: { home: 'Home', send: 'Send', track: 'Track', services: 'Services', about: 'About', contact: 'Contact', signIn: 'Sign in', account: 'My account', staff: 'Back office', signOut: 'Sign out' },
  hero: {
    eyebrow: 'Delivery all over Tunisia',
    title1: 'Your parcel,', title2: 'in your hands', title3: 'wherever you are.',
    lead: 'Send a parcel in two minutes, see the price straight away and follow every step to the door. Every shipment earns you loyalty points.',
    send: 'Send a parcel', trackPh: 'Tracking code, e.g. C19-2048-7731', track: 'Track',
    s1: 'regions covered', s2: 'delivered on time', s3: 'average rating',
    card: 'On the way to Sousse', cardSub: 'Courier: Walid · arriving around 4:30 pm',
  },
  how: { eyebrow: 'How it works', title: 'Four steps, zero stress', steps: [
    ['Create your account', 'Sign up in 30 seconds to keep your shipments and points.'],
    ['Request a delivery', 'Pick the service and see the exact price before you confirm.'],
    ['Track your deliveries', 'Every step shows up live, from pickup to hand-over.'],
    ['Enjoy our offers', 'Earn points with every parcel and swap them for free shipping.'],
  ] },
  svc: { eyebrow: 'Our services', title: 'The right service for every parcel', from: 'from', days: { standard: '2 to 4 days', express: 'Next day', sameday: 'Same day' },
    standard: ['Standard', 'The best price, anywhere in the country.'],
    express: ['Express', 'Delivered the next day, all over Tunisia.'],
    sameday: ['Same day', 'Within your region, dropped off before noon.'],
    extras: [['Door-to-door', 'Pickup and delivery at the address you choose.'], ['Cash on delivery', 'The courier collects for you, paid out within 48 h.'], ['Fragile parcels', 'Reinforced packing and careful handling.'], ['Businesses', 'Volume rates and a dashboard for online shops.']],
  },
  why: { eyebrow: 'Our standards', title: 'Why people trust us', items: [
    ['Speed', 'Routes optimised every morning.'],
    ['Your parcels, safe', 'Every parcel is scanned at every step.'],
    ['On time', 'A promised date is a kept date.'],
    ['Professional', 'Trained, identified couriers.'],
    ['Trust', 'A rating, a review: we listen.'],
  ] },
  testi: { eyebrow: 'They trust us', title: 'What our customers say', items: [
    ['Boutique Yasmine', 'Online shop, Tunis', 'Since COLIS-19, my customers get their orders the next day and I’m paid within 48 h. Tracking saves me all the phone calls.'],
    ['Monji Ben Tarek', 'Private customer, Sfax', 'I sent a gift to my daughter in Bizerte: clear price, delivered early, and I could follow every step.'],
    ['Atelier Zitouna', 'Crafts, Sousse', 'Our ceramics arrive in one piece thanks to the fragile option. Customer service answers fast.'],
  ] },
  cta: { title: 'Ready to send your first parcel?', lead: 'You see the price before you confirm. No account needed to try.', btn: 'Get my price' },
  send: {
    title: 'Send a parcel', lead: 'Three steps. The price updates with every choice.',
    steps: ['Route and service', 'The parcel', 'Sender and recipient'],
    from: 'From', to: 'To', pick: 'Choose a city', service: 'Service',
    size: 'Size', sizes: { S: ['Small', 'Envelope, jewellery'], M: ['Medium', 'Shoe box'], L: ['Large', 'Moving box'] },
    weight: 'Weight (kg)', fragile: 'Fragile parcel (+2 TND)', cod: 'Cash to collect on delivery (TND, optional)',
    sender: 'Sender', receiver: 'Recipient', name: 'Full name', address: 'Address', phone: 'Phone',
    next: 'Continue', back: 'Back', confirm: 'Confirm shipment',
    summary: 'Your quote', lines: { base: 'Service', size: 'Size', weight: 'Extra weight', distance: 'Distance', fragile: 'Fragile option' },
    total: 'Total', eta: 'Estimated delivery', today: 'today', tomorrow: 'tomorrow', inDays: 'in {a} to {b} days',
    noSameDay: 'Same day only works within one region: delivered tomorrow.',
    pts: '+{n} loyalty points',
    done: 'Parcel booked!', doneLead: 'Keep this code: it lets you track the parcel at any time.', copy: 'Copy', copied: 'Copied', trackIt: 'Track this parcel', another: 'Send another parcel',
    req: 'Required', same: 'Choose two cities', guestHint: 'Sign in to earn points on this shipment.',
  },
  track: {
    title: 'Track a delivery', lead: 'Enter the code you got when sending. Try for example', search: 'Search', notFound: 'No parcel with this code. Check that it looks like C19-0000-0000.',
    status: { created: 'Shipment booked', picked: 'Picked up', hub: 'At the sorting centre', out: 'Out for delivery', delivered: 'Delivered' },
    statusSub: { created: 'We are arranging the pickup.', picked: 'The courier has the parcel.', hub: 'Sorted and ready for the route.', out: 'The courier is on the way.', delivered: 'Handed to the recipient.' },
    eta: 'Expected', courier: 'Courier', service: 'Service', price: 'Price', rate: 'Rate this delivery', thanks: 'Thanks for your feedback!', share: 'Copy link',
  },
  auth: {
    in: 'Sign in', up: 'Create an account', email: 'Email address', name: 'Full name', city: 'City', password: 'Password',
    noAccount: 'No account yet?', haveAccount: 'Already registered?', unknown: 'No account with this address on this device. Create one, or try the demo.',
    demo: 'Try the customer space', demoStaff: 'Try the back office', or: 'or',
    note: 'Demo version: your data stays in this browser and is never sent anywhere.',
    perks: ['All your shipments in one place', 'Loyalty points with every parcel', 'Rate your couriers'],
  },
  acc: {
    hello: 'Hello {n}', lead: 'Here are your shipments and points.', points: 'Loyalty points', next: '{n} more points for a free standard shipment',
    active: 'In progress', delivered: 'Delivered', spent: 'Spent', all: 'All', empty: 'No shipments yet.', send: 'New shipment', to: 'to', open: 'View',
  },
  staff: {
    title: 'Back office', lead: 'Team view: every parcel, its status and the couriers.', total: 'Parcels', transit: 'In transit', done: 'Delivered', revenue: 'Revenue',
    search: 'Search a code, a city, a name…', advance: 'Next step', byCity: 'Shipments by origin city', rating: 'Average rating', reset: 'Reset the demo', none: 'No parcel found.',
    cols: ['Code', 'Route', 'Customer', 'Service', 'Status', 'Price', ''],
  },
  about: { eyebrow: 'About', title: 'A young Tunisian team taking care of your parcels', p1: 'COLIS-19 started in 2021, in the middle of the pandemic, when getting things delivered became essential. We deliver all over Tunisia with a young, disciplined and motivated team.', p2: 'Our goal: make your life simpler, with clear prices, honest tracking and loyalty points on every shipment, to become your most trusted courier in Tunisia.', values: 'Our values', careers: 'Join us', careersLead: 'We are hiring couriers and sorting staff across the country.', apply: 'Apply' },
  contact: { eyebrow: 'Contact', title: 'Need help or information?', lead: 'Write to us, we answer as fast as we can.', hours: 'Mon – Sat: 9:00 – 18:00', where: 'Tunis, Tunisia', name: 'Full name', email: 'Email address', topic: 'Subject', topics: ['Tracking a parcel', 'Business account', 'Complaint', 'Other'], msg: 'Your message', send: 'Send message', sent: 'Message received (demo): we will get back to you very soon.' },
  footer: { tag: 'Fast, safe parcel delivery all over Tunisia.', links: 'Links', help: 'Help', demo: 'Demo project, designed and built by', rights: 'All rights reserved.' },
  nf: { title: 'Page not found', lead: 'This parcel got lost… but you didn’t.', home: 'Back to home' },
  ago: { now: 'just now', m: '{n} min ago', h: '{n} h ago', d: '{n} d ago' },
};

const DICTS = { fr, en };
const Ctx = createContext(null);

export function LangProvider({ children }) {
  // ?lang=en or ?lang=fr in a link wins, then the visitor's last choice, then French.
  const [lang, setLang] = useState(() => {
    const q = new URLSearchParams(window.location.search).get('lang');
    return q === 'en' || q === 'fr' ? q : localStorage.getItem('colis19.lang') || 'fr';
  });
  useEffect(() => { localStorage.setItem('colis19.lang', lang); document.documentElement.lang = lang; }, [lang]);
  const dict = DICTS[lang];
  const t = (path, vars) => {
    let v = path.split('.').reduce((o, k) => (o == null ? o : o[k]), dict);
    if (typeof v === 'string' && vars) v = v.replace(/\{(\w+)\}/g, (_, k) => vars[k]);
    return v ?? path;
  };
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export const useT = () => useContext(Ctx);

export function useAgo() {
  const { t } = useT();
  return (ts) => {
    const m = Math.round((Date.now() - ts) / 60000);
    if (m < 1) return t('ago.now');
    if (m < 60) return t('ago.m', { n: m });
    if (m < 60 * 24) return t('ago.h', { n: Math.round(m / 60) });
    return t('ago.d', { n: Math.round(m / 1440) });
  };
}

export function money(v, lang) {
  return `${v.toLocaleString(lang === 'fr' ? 'fr-TN' : 'en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })} ${lang === 'fr' ? 'DT' : 'TND'}`;
}
