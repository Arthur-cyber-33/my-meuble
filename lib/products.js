import products from '../data/products.json';

export function getProducts() {
  return products;
}

export function getProduct(id) {
  return products.find((p) => p.id === id) || null;
}

export function formatPrice(cents) {
  return (cents / 100).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });
}
