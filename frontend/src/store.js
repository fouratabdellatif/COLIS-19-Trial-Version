// Demo data layer: everything lives in the visitor's browser (localStorage).
import { useEffect, useState, useSyncExternalStore } from 'react';

export const CITIES = [
  'Tunis', 'Ariana', 'Ben Arous', 'La Marsa', 'Le Bardo', 'La Soukra', 'Manouba', 'Bizerte', 'Nabeul',
  'Hammamet', 'Kélibia', 'Sousse', 'Hammam Sousse', 'Monastir', 'Mahdia', 'Kairouan', 'Sfax', 'Gabès',
  'Médenine', 'Djerba', 'Zarzis', 'Tataouine', 'Gafsa', 'Tozeur', 'Kasserine', 'Sidi Bouzid', 'Le Kef',
  'Jendouba', 'Béja', 'Siliana', 'Zaghouan', 'Kébili',
];

// Rough region of each city, used for delivery time and price.
const REGION = {
  Tunis: 'n', Ariana: 'n', 'Ben Arous': 'n', 'La Marsa': 'n', 'Le Bardo': 'n', 'La Soukra': 'n', Manouba: 'n',
  Bizerte: 'n', Nabeul: 'n', Hammamet: 'n', Kélibia: 'n', Zaghouan: 'n', Béja: 'n', Jendouba: 'n', 'Le Kef': 'n', Siliana: 'n',
  Sousse: 'c', 'Hammam Sousse': 'c', Monastir: 'c', Mahdia: 'c', Kairouan: 'c', Sfax: 'c', Kasserine: 'c', 'Sidi Bouzid': 'c',
  Gabès: 's', Médenine: 's', Djerba: 's', Zarzis: 's', Tataouine: 's', Gafsa: 's', Tozeur: 's', Kébili: 's',
};

export const SERVICES = {
  standard: { base: 7, days: [2, 3], icon: 'Package' },
  express: { base: 12, days: [1, 1], icon: 'Zap' },
  sameday: { base: 18, days: [0, 0], icon: 'Timer' },
};

export const SIZES = { S: 0, M: 2, L: 5 };

export const STATUSES = ['created', 'picked', 'hub', 'out', 'delivered'];

export function quote({ from, to, service = 'standard', size = 'S', weight = 1, fragile = false }) {
  const s = SERVICES[service];
  const w = Math.max(0, Math.ceil(Number(weight) || 0) - 1) * 1.5;
  const sameCity = from && to && from === to;
  const distance = !from || !to || sameCity ? 0 : REGION[from] === REGION[to] ? 2 : 4.5;
  const lines = [
    ['base', s.base],
    ['size', SIZES[size] || 0],
    ['weight', w],
    ['distance', distance],
    ['fragile', fragile ? 2 : 0],
  ].filter(([, v]) => v > 0);
  const total = Math.round(lines.reduce((a, [, v]) => a + v, 0) * 100) / 100;
  let days = s.days;
  if (service === 'sameday' && from && to && REGION[from] !== REGION[to]) days = [1, 1];
  if (service === 'standard' && distance > 2) days = [3, 4];
  return { lines, total, days, sameDayOk: !(service === 'sameday' && from && to && REGION[from] !== REGION[to]) };
}

const KEY = 'colis19.v2';
const H = 3600e3;

function makeCode() {
  const n = () => Math.floor(1000 + Math.random() * 9000);
  return `C19-${n()}-${n()}`;
}

function seed() {
  const now = Date.now();
  const mk = (code, from, to, service, status, ageH, extra = {}) => {
    const q = quote({ from, to, service, size: extra.size || 'M', weight: extra.weight || 2 });
    const history = STATUSES.slice(0, status + 1).map((st, i) => ({ status: st, at: now - (ageH - i * (ageH / 5)) * H }));
    return {
      code, from, to, service, size: extra.size || 'M', weight: extra.weight || 2, fragile: false,
      sender: { name: extra.sender || 'Boutique Yasmine', city: from },
      receiver: { name: extra.receiver || 'Sami B.', city: to },
      price: q.total, status: STATUSES[status], history, createdAt: now - ageH * H,
      owner: extra.owner || null, rating: extra.rating || null, courier: extra.courier || null,
    };
  };
  return {
    user: null,
    users: {},
    parcels: [
      mk('C19-2048-7731', 'Tunis', 'Sousse', 'express', 3, 20, { owner: 'demo', receiver: 'Amira K.', courier: 'Walid' }),
      mk('C19-5512-0934', 'Ariana', 'Sfax', 'standard', 2, 40, { owner: 'demo', receiver: 'Hedi M.', courier: 'Nour' }),
      mk('C19-9001-4420', 'Nabeul', 'Tunis', 'standard', 4, 70, { owner: 'demo', receiver: 'Leila T.', rating: 5, courier: 'Walid' }),
      mk('C19-3307-1188', 'Bizerte', 'Monastir', 'express', 4, 96, { owner: 'demo', receiver: 'Karim S.', courier: 'Aymen' }),
      mk('C19-6620-5509', 'Sousse', 'Djerba', 'standard', 1, 6, { sender: 'Atelier Zitouna', receiver: 'Rim A.' }),
      mk('C19-7140-2263', 'Tunis', 'La Marsa', 'sameday', 3, 3, { sender: 'Pharma Lac', receiver: 'Omar F.', courier: 'Nour' }),
      mk('C19-8875-6612', 'Gabès', 'Tunis', 'standard', 0, 1, { sender: 'Dattes du Sud', receiver: 'Ines H.', size: 'L', weight: 6 }),
      mk('C19-1199-3046', 'Kairouan', 'Ben Arous', 'express', 4, 50, { sender: 'Tapis Aghlabides', receiver: 'Nadia Z.', rating: 4, courier: 'Aymen' }),
      mk('C19-4410-7785', 'Monastir', 'Mahdia', 'standard', 2, 18, { sender: 'Boutique Yasmine', receiver: 'Salma D.', courier: 'Walid' }),
    ],
  };
}

let state;
try { state = JSON.parse(localStorage.getItem(KEY)) || seed(); } catch { state = seed(); }
const listeners = new Set();
function commit(next) {
  state = next;
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full or blocked */ }
  listeners.forEach((l) => l());
}
const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l); };

export function useStore(select = (s) => s) {
  return select(useSyncExternalStore(subscribe, () => state));
}

export const actions = {
  createParcel(form) {
    const q = quote(form);
    let code = makeCode();
    while (state.parcels.some((p) => p.code === code)) code = makeCode();
    const parcel = {
      code, from: form.from, to: form.to, service: form.service, size: form.size, weight: Number(form.weight) || 1,
      fragile: !!form.fragile, cod: Number(form.cod) || 0,
      sender: { name: form.senderName, city: form.from, address: form.senderAddress },
      receiver: { name: form.receiverName, city: form.to, address: form.receiverAddress },
      price: q.total, status: 'created', history: [{ status: 'created', at: Date.now() }],
      createdAt: Date.now(), owner: state.user?.id || null, rating: null, courier: null,
    };
    commit({ ...state, parcels: [parcel, ...state.parcels] });
    return parcel;
  },
  advance(code) {
    commit({
      ...state,
      parcels: state.parcels.map((p) => {
        if (p.code !== code) return p;
        const i = STATUSES.indexOf(p.status);
        if (i >= STATUSES.length - 1) return p;
        const next = STATUSES[i + 1];
        return { ...p, status: next, history: [...p.history, { status: next, at: Date.now() }], courier: p.courier || (next === 'out' ? ['Walid', 'Nour', 'Aymen'][Math.floor(Math.random() * 3)] : null) };
      }),
    });
  },
  rate(code, rating) {
    commit({ ...state, parcels: state.parcels.map((p) => (p.code === code ? { ...p, rating } : p)) });
  },
  signUp({ name, email, city }) {
    const id = email.trim().toLowerCase();
    const user = { id, name: name.trim(), city, joinedAt: Date.now() };
    commit({ ...state, user, users: { ...state.users, [id]: user } });
    return user;
  },
  signIn(email) {
    const id = email.trim().toLowerCase();
    const user = state.users[id];
    if (!user) return null;
    commit({ ...state, user });
    return user;
  },
  demo(role = 'client') {
    const user = role === 'staff'
      ? { id: 'staff', name: 'Équipe COLIS-19', role: 'staff' }
      : { id: 'demo', name: 'Yasmine', city: 'Tunis', role: 'client' };
    commit({ ...state, user });
  },
  signOut() { commit({ ...state, user: null }); },
  reset() { commit(seed()); },
};

export const findParcel = (code) => state.parcels.find((p) => p.code.toUpperCase() === code.trim().toUpperCase());

export function points(parcels) {
  return parcels.reduce((a, p) => a + Math.floor(p.price) + (p.status === 'delivered' ? 5 : 0), 0);
}

// Re-render every minute so "2 h ago" labels stay fresh.
export function useTick(ms = 60000) {
  const [, set] = useState(0);
  useEffect(() => { const t = setInterval(() => set((x) => x + 1), ms); return () => clearInterval(t); }, [ms]);
}
