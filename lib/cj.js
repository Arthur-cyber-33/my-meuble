/**
 * Client minimal pour l'API CJ Dropshipping (v2).
 * Docs : https://developers.cjdropshipping.com/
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
  tokenExpiry = Date.now() + 24 * 60 * 60 * 1000;
  return cachedToken;
}

/**
 * Crée une commande chez CJ (expédiée directement au client).
 * @param {object} order { orderNumber, shipping:{name,phone,address,city,province,zip,countryCode}, products:[{vid,quantity}] }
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
      logisticName: 'CJPacket Ordinary',
      fromCountryCode: 'CN',
      payType: 2,
      products: products.map((p) => ({ vid: p.vid, quantity: p.quantity }))
    })
  });

  const data = await res.json();
  if (data?.code !== 200) {
    throw new Error(`CJ createOrder failed: ${JSON.stringify(data)}`);
  }
  return data.data;
}
