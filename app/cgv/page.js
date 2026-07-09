export const metadata = { title: 'CGV — My Meuble' };

export default function CGV() {
  return (
    <div className="legal">
      <h1>Conditions Générales de Vente</h1>
      <h2>1. Prix</h2>
      <p>Les prix sont indiqués en euros, toutes taxes comprises, livraison incluse.</p>
      <h2>2. Commande et paiement</h2>
      <p>Le paiement s'effectue en ligne de manière sécurisée via Stripe (carte bancaire).</p>
      <h2>3. Livraison</h2>
      <p>
        Les produits sont expédiés depuis nos entrepôts partenaires. Délai indicatif de
        livraison : 2 à 5 semaines selon le produit. Un numéro de suivi est communiqué par e-mail.
      </p>
      <h2>4. Droit de rétractation</h2>
      <p>
        Conformément à l'article L221-18 du Code de la consommation, vous disposez de 14
        jours à compter de la réception pour exercer votre droit de rétractation, sans
        avoir à justifier de motif. Contactez-nous à contact.monpetitchantier@gmail.com.
      </p>
      <h2>5. Garanties</h2>
      <p>
        Tous nos produits bénéficient de la garantie légale de conformité (2 ans) et de la
        garantie contre les vices cachés.
      </p>
      <h2>6. Service client</h2>
      <p>contact.monpetitchantier@gmail.com — réponse sous 48 h ouvrées.</p>
      <p style={{ marginTop: 20, fontStyle: 'italic' }}>
        ⚠️ Modèle à faire relire/adapter avant mise en ligne (CGV obligatoires pour la
        vente en ligne aux particuliers en France).
      </p>
    </div>
  );
}
