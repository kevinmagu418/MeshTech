import {products} from '@/features/catalog/data/products';

export type SavedEnquiryLine = {productId: string; quantity: number};
const STORAGE_KEY = 'mesh-tech-enquiry-list';
const EMPTY: SavedEnquiryLine[] = [];
const listeners = new Set<() => void>();
let snapshot: SavedEnquiryLine[] | undefined;

function validLines(value: unknown): SavedEnquiryLine[] {
  if (!Array.isArray(value)) return [];
  return value.filter((line): line is SavedEnquiryLine =>
    typeof line?.productId === 'string'
    && products.some((product) => product.id === line.productId)
    && Number.isInteger(line?.quantity) && line.quantity > 0,
  );
}

function getSnapshot(): SavedEnquiryLine[] {
  if (typeof window === 'undefined') return EMPTY;
  if (snapshot) return snapshot;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    snapshot = validLines(raw ? JSON.parse(raw) : []);
  } catch {
    snapshot = [];
  }
  return snapshot;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const storageListener = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    snapshot = undefined;
    listeners.forEach((callback) => callback());
  };
  window.addEventListener('storage', storageListener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', storageListener);
  };
}

function update(transform: (current: SavedEnquiryLine[]) => SavedEnquiryLine[]) {
  snapshot = transform(getSnapshot());
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot)); } catch { /* Keep the current in-memory enquiry selection. */ }
  listeners.forEach((listener) => listener());
}

export const enquiryStore = {
  getSnapshot,
  subscribe,
  add(productId: string) {
    if (!products.some((product) => product.id === productId)) return;
    update((current) => {
      const found = current.find((line) => line.productId === productId);
      return found
        ? current.map((line) => line.productId === productId ? {...line, quantity: Math.min(line.quantity + 1, 99)} : line)
        : [...current, {productId, quantity: 1}];
    });
  },
  setQuantity(productId: string, quantity: number) {
    update((current) => quantity < 1
      ? current.filter((line) => line.productId !== productId)
      : current.map((line) => line.productId === productId ? {...line, quantity: Math.min(quantity, 99)} : line));
  },
  remove(productId: string) { update((current) => current.filter((line) => line.productId !== productId)); },
  clear() { update(() => []); },
};

export {EMPTY as emptyEnquirySnapshot};
