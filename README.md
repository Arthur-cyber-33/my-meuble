# My Meuble — Mobilier design (dropshipping)

Site e-commerce Next.js épuré : catalogue → panier → paiement Stripe → **commande automatique chez le fournisseur** (API CJ Dropshipping).

## 🚀 Déployer sans rien casser (GitHub + Vercel)

L'erreur classique : Vercel ne trouve pas `package.json` parce que les fichiers sont dans un sous-dossier du repo.

1. **Dézippe** `my-meuble.zip` sur ton Mac.
2. Sur GitHub : crée un repo (ou vide l'ancien) → « Add file > Upload files ».
3. **Ouvre le dossier `my-meuble` et glisse son CONTENU** (app, components, data, lib, package.json, etc.) — **pas le dossier lui-même**.
4. Vérifie sur GitHub que `package.json` est visible **à la racine** du repo, à côté de `app/`. Sinon, Vercel échouera.
5. Ne mets **aucun zip** ni fichier parasite dans le repo.
6. Sur Vercel : Add New > Project → importe le repo → ajoute les variables d'environnement (voir `.env.example`) → Deploy.
7. Après le 1er déploiement : ajoute `NEXT_PUBLIC_SITE_URL` = ton URL Vercel, puis redéploie.
8. Stripe (mode test) : Développeurs > Webhooks → endpoint `https://TON-URL.vercel.app/api/stripe-webhook`, événement `checkout.session.completed` → copie le secret `whsec_...` dans Vercel.

Si le build échoue : Vercel > ton projet > Deployments > clique sur le déploiement rouge → copie le message d'erreur des « Build Logs ».

**Test de paiement** : carte `4242 4242 4242 4242`, date future, CVC 123.

## Catalogue

Édite `data/products.json` : noms, descriptions, **prix en centimes** (89900 = 899 €), photos, et `cjVid` (identifiant variante CJ Dropshipping) pour la commande automatique.

Produits actuels (repérés sur Alibaba, prix/photos = exemples à remplacer) :
- Canapé d'angle modulable nordique en tissu (produit vedette)
- Table basse ovale moderne (style HOMEYLIFE)
- Lampadaire arc, tapis berbère (compléments)

## ⚠️ Alibaba vs CJ Dropshipping

Les fiches Alibaba sont du **B2B** : minimum de commande, expédition par fret, **pas d'API** pour commander à l'unité automatiquement. Options :
1. **Trouver les mêmes produits (ou équivalents) sur cjdropshipping.com** → l'automatisation marche telle quelle (recommandé).
2. Négocier du dropshipping à l'unité avec le vendeur Alibaba → commandes à passer à la main.
3. Acheter un petit stock et expédier soi-même.

Demande toujours un devis réel (produit + transport + douane) avant de fixer tes prix. Meubles volumineux = fret cher : vise au moins ×2,5 sur le coût total.

## Légal (France) — avant d'encaisser en réel

- **SIRET obligatoire** (Stripe le demande) : micro-entreprise gratuite sur formalites.entreprises.gouv.fr.
- Mentions légales et CGV à compléter (pages incluses).
- Import : TVA à l'import, conformité CE (tu es l'importateur — normes d'inflammabilité des mousses pour les canapés).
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
