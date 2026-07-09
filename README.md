# My Meuble — Boutique mobilier (dropshipping)

Site Next.js : catalogue avec promos → panier → paiement Stripe → commande automatique fournisseur (API CJ Dropshipping).

## Mettre en ligne (GitHub + Vercel)

1. Sur GitHub : vide ton repo, puis « Add file > Upload files » en glissant le CONTENU de ce dossier (app, components, data, lib, package.json…) — PAS le dossier lui-même.
2. Vérifie que package.json est à la racine du repo et contient "next".
3. Vercel : Add New > Project → importe le repo → ajoute les variables d'environnement (voir .env.example) → Deploy.
4. Ajoute NEXT_PUBLIC_SITE_URL = ton URL Vercel, redéploie.
5. Stripe > Webhooks : endpoint https://TON-URL/api/stripe-webhook, événement checkout.session.completed → secret whsec_ dans Vercel.
6. Test : carte 4242 4242 4242 4242.

## Catalogue

data/products.json : prix en centimes (89900 = 899 €), oldPrice = prix barré, image = URL photo, cjVid = identifiant variante CJ Dropshipping (nécessaire pour la commande automatique).

## Légal (France)

SIRET obligatoire (micro-entreprise gratuite : formalites.entreprises.gouv.fr), mentions légales + CGV à compléter, TVA import et conformité CE à vérifier. Infos indicatives — voir URSSAF/comptable.
