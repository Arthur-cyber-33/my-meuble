/**
 * Client minimal pour l'API CJ Dropshipping (v2).
 * Docs : https://developers.cjdropshipping.com/
 *
 * Le token d'accès est mis en cache en mémoire (valide ~15 jours,
 * on le renouvelle toutes les 24 h par sécurité).
 */

const BASE = 'https://developers.cjdropshipping.com/api2.0/v1';

let cachedToken = null;
let tokenExpiry = 0;

async function getAccessToken() {
  if (cachedToken && Date.now() < tokenExpiry) return cachedToken;

  const res = await fetch(`${BASE}/authentication/getAccessToken`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: process.env.CJ_EMAIL,
      password: process.env.CJ_API_KEY
    })
  });
  const data = await res.json();
  if (!data?.data?.accessToken) {
    throw new Error(`CJ auth failed: ${JSON.stringify(data)}`);
  }
  cachedToken = data.data.accessToken;
  tokenExpiry = Date.now() + 24 * 60 * 60 * 1000; // 24 h
  return cachedToken;
}

/**
 * Crée une commande chez CJ (le fournisseur expédie directement au client).
 * @param {object} order
 * @param {string} order.orderNumber   Référence unique (ex : id session Stripe)
 * @param {object} order.shipping      { name, phone, address, city, province, zip, countryCode }
 * @param {Array}  order.products      [{ vid, quantity }]
 */
export async function createCjOrder({ orderNumber, shipping, products }) {
  const token = await getAccessToken();

  const res = await fetch(`${BASE}/shopping/order/createOrderV2`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'CJ-Access-Token': token
    },
    body: JSON.stringify({
      orderNumber,
      shippingCountryCode: shipping.countryCode,
      shippingProvince: shipping.province || shipping.city,
      shippingCity: shipping.city,
      shippingAddress: shipping.address,
      shippingZip: shipping.zip,
      shippingCustomerName: shipping.name,
      shippingPhone: shipping.phone || '',
      logisticName: 'CJPacket Ordinary', // à ajuster selon les options dispo
      fromCountryCode: 'CN',
      payType: 2, // paiement depuis le solde du compte CJ
      products: products.map((p) => ({ vid: p.vid, quantity: p.quantity }))
    })
  });

  const data = await res.json();
  if (data?.code !== 200) {
    throw new Error(`CJ createOrder failed: ${JSON.stringify(data)}`);
  }
  return data.data; // contient l'orderId CJ
}
