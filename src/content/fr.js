// The escape sequence for a non-breaking space appears before colons and inside "2 heures".
export default {
  meta: {
    title: 'LivrExpress\u00a0: livraison de colis en 2\u00a0heures à Kampala',
    description:
      'Un projet de démonstration fictif\u00a0: livraison de colis en 2\u00a0heures dans tout Kampala, avec suivi et collectes planifiées.',
  },
  a11y: { mainNav: 'Principale', language: 'Langue', skip: 'Aller au contenu', pause: 'Mettre les animations en pause', play: 'Relancer les animations' },
  tagline: 'Livraison de colis en 2\u00a0heures à Kampala',
  cta: { label: 'Demander une livraison', short: 'Demander' },
  demo: {
    title: 'Ceci est une démo',
    body: 'LivrExpress est un projet fictif\u00a0: aucune livraison n’a été réservée et rien n’a été envoyé.',
    close: 'Compris',
  },
  nav: { features: 'Atouts', manifesto: 'Manifeste', protocol: 'Protocole' },
  hero: {
    lead: 'Vitesse et',
    drama: 'précision.',
    sub: 'LivrExpress livre vos colis dans tout Kampala en 2\u00a0heures.',
  },
  features: {
    shuffler: {
      title: 'Livré en 2\u00a0heures',
      body: 'De la collecte à la remise, dans tout Kampala.',
      labels: ['Collecté', 'En route', 'Remis'],
    },
    typewriter: {
      title: 'Suivi en direct',
      body: 'Suivez votre colis de la collecte jusqu’à la porte.',
      tag: 'Aperçu du suivi',
      messages: ['Coursier assigné', 'Colis collecté', 'En livraison', 'Livré'],
    },
    scheduler: {
      title: 'Collectes planifiées par jour',
      body: 'Choisissez le jour qui vous convient et validez.',
      days: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
      prefix: 'Collecte\u00a0:',
      save: 'Valider',
      saved: 'Validé',
    },
  },
  manifesto: {
    common: 'La plupart des coursiers se concentrent sur\u00a0: livrer plus de colis.',
    ours: {
      before: 'Nous, nous tenons notre promesse\u00a0:',
      accent: 'deux heures.',
      after: '',
    },
  },
  protocol: [
    { title: 'Demande', body: 'Indiquez où collecter, où livrer et quand.' },
    { title: 'Collecte', body: 'Un coursier vient chercher le colis chez vous.' },
    { title: 'Livraison', body: 'Suivez-le à travers Kampala, jusqu’à la porte.' },
  ],
  getStarted: { title: 'Votre colis, livré en deux heures.' },
  footer: {
    explore: 'Explorer',
    service: 'Service',
    status: 'Mode démo',
    note: 'Projet de démonstration. LivrExpress est une marque fictive et n’effectue aucune livraison réelle.',
  },
}
