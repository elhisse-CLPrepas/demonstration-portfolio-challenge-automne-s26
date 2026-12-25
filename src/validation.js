/** Décision humaine reçue ; les contrôles techniques restent enregistrés séparément. */
export const validationS26 = Object.freeze({
  status: 'VALIDÉE',
  date: '2026-12-25',
  dateLabel: '25 décembre 2026',
  timezone: 'Africa/Casablanca',
  decidedBy: 'Prof. Abderrahman El Hisse — pilote LN-IA',
  scope: 'Contenu pédagogique de la démonstration réelle S26 et portfolio du dispositif',
  source: 'Instruction explicite du pilote dans la conversation du 25 décembre 2026',
  decision: 'Validation du contenu de la démonstration réelle et demande de mise à jour du README et des autres fichiers du dossier.',
  limits: [
    'Cette décision ne certifie aucun acquis individuel des participants.',
    'Elle ne remplace pas les recettes techniques des versions ultérieures.',
    'Les dates, limites et résultats des preuves et recettes historiques sont conservés.',
    'Aucune animation, installation sur appareil physique ou utilisation d’un lecteur d’écran n’est déduite de cette décision.'
  ]
})

export const validationLabel = `Validation pédagogique du contenu : ${validationS26.status}.`
export const validationNotice = `${validationLabel} Décision de ${validationS26.decidedBy}, reçue le ${validationS26.dateLabel} (${validationS26.timezone}).`
