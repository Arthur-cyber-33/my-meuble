export const metadata = { title: 'Mentions légales — My Meuble' };

export default function MentionsLegales() {
  return (
    <div className="legal">
      <h1>Mentions légales</h1>
      <h2>Éditeur du site</h2>
      <p>
        [NOM / RAISON SOCIALE] — [statut : micro-entrepreneur / SASU / …]<br />
        SIRET : [À COMPLÉTER — obligatoire]<br />
        Adresse : [À COMPLÉTER]<br />
        Contact : contact.monpetitchantier@gmail.com
      </p>
      <h2>Directeur de la publication</h2>
      <p>[NOM DU RESPONSABLE]</p>
      <h2>Hébergement</h2>
      <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com</p>
      <h2>Données personnelles</h2>
      <p>
        Les données collectées (nom, adresse, e-mail) servent uniquement au traitement des
        commandes et à la livraison. Elles sont transmises à notre prestataire de paiement
        (Stripe) et à notre partenaire logistique pour l'expédition. Conformément au RGPD,
        vous disposez d'un droit d'accès, de rectification et de suppression en écrivant à
        contact.monpetitchantier@gmail.com.
      </p>
      <p style={{ marginTop: 20, fontStyle: 'italic' }}>
        ⚠️ Page à compléter avant mise en ligne : vendre sans SIRET ni mentions légales
        complètes est illégal en France.
      </p>
    </div>
  );
}
