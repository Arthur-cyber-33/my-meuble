# My Meuble — Mobilier design (dropshipping)

Site e-commerce Next.js au design épuré : catalogue → panier → paiement Stripe → **commande automatique chez le fournisseur** via l'API CJ Dropshipping.

Produit vedette : canapé d'angle modulable nordique en tissu (repéré sur Alibaba).

## ⚠️ Important — Alibaba vs CJ Dropshipping

Le canapé vient d'une fiche **Alibaba**. Or Alibaba est une plateforme B2B :
- les vendeurs imposent souvent un **minimum de commande (MOQ)** et expédient par fret (bateau), pas à l'unité chez un client ;
- il n'existe **pas d'API Alibaba** pour commander automatiquement à chaque vente.

Trois options :
1. **Chercher le même canapé (ou équivalent) sur cjdropshipping.com** → l'automatisation du site fonctionne telle quelle (recommandé pour démarrer).
2. Contacter le vendeur Alibaba pour du dropshipping à l'unité → commandes à passer **à la main** à chaque vente.
3. Acheter un petit stock Alibaba et expédier soi-même → plus de marge, plus de risque.

Le prix affiché (899 €) est un exemple : demande un devis réel (produit + transport + droits de douane) avant de fixer ton prix. Remplace aussi les images placeholder par les vraies photos du fournisseur.

## Mise en route

1. `cp .env.example .env.local` puis remplir les clés (Stripe, CJ).
2. Éditer `data/products.json` : vrais produits, prix en centimes (89900 = 899 €), vraies photos, `cjVid` CJ.
3. `npm install && npm run dev` → http://localhost:3000
4. Test paiement : carte `4242 4242 4242 4242` (mode test Stripe).
5. Déploiement : pousser sur GitHub → importer dans Vercel → variables d'environnement → webhook Stripe `checkout.session.completed` vers `https://TON-SITE/api/stripe-webhook`.

## Légal (France) — avant d'encaisser

- Micro-entreprise (SIRET) : formalites.entreprises.gouv.fr — requis par Stripe.
- Mentions légales et CGV à compléter (pages incluses, textes à trous).
- Import : TVA à l'import + conformité CE (tu es l'importateur). Pour un canapé : normes d'inflammabilité des mousses à vérifier.
- Cotisations micro-entreprise : ~12,3 % du CA (achat-revente).

*Infos indicatives — vérifie auprès de l'URSSAF ou d'un comptable.*

## Structure

```
data/products.json          ← catalogue (id, prix, image, cjVid)
app/page.js                 ← accueil (hero canapé + grille)
app/produit/[id]/page.js    ← fiche produit
app/panier/page.js          ← panier
app/api/checkout/route.js   ← paiement Stripe
app/api/stripe-webhook/     ← 🤖 commande auto fournisseur après paiement
lib/cj.js                   ← client API CJ Dropshipping
```
