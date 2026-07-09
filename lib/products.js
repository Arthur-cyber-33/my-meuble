import products from '../data/products.json';

export const CATEGORIES = [
  { slug: 'canape', label: 'Canapés' },
  { slug: 'table', label: 'Tables' },
  { slug: 'assise', label: 'Assises' },
  { slug: 'rangement', label: 'Rangement' },
  { slug: 'deco', label: 'Luminaire & Déco' }
];

export function getProducts() {
  return products;
}

export function getProduct(id) {
  return products.find((p) => p.id === id) || null;
}

export function getByCategory(slug) {
  return products.filter((p) => p.category === slug);
}

export function getCategory(slug) {
  return CATEGORIES.find((c) => c.slug === slug) || null;
}

export function formatPrice(cents) {
  return (cents / 100).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });
}

export function discount(p) {
  if (!p.oldPrice || p.oldPrice <= p.price) return null;
  return Math.round((1 - p.price / p.oldPrice) * 100);
}
