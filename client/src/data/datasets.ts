export const datasetPublic = [
  { id: 1, zone: "Paris Centre", livraisons_total: 15420, delai_moyen_min: 24, satisfaction_client: 4.8, date_maj: "2026-01-12" },
  { id: 2, zone: "Lyon Métropole", livraisons_total: 8950, delai_moyen_min: 28, satisfaction_client: 4.6, date_maj: "2026-01-12" },
  { id: 3, zone: "Marseille Littoral", livraisons_total: 7200, delai_moyen_min: 32, satisfaction_client: 4.5, date_maj: "2026-01-12" },
  { id: 4, zone: "Bordeaux Centre", livraisons_total: 5600, delai_moyen_min: 26, satisfaction_client: 4.7, date_maj: "2026-01-12" },
  { id: 5, zone: "Lille Flandres", livraisons_total: 6100, delai_moyen_min: 29, satisfaction_client: 4.6, date_maj: "2026-01-12" },
  { id: 6, zone: "Nantes Atlantique", livraisons_total: 4800, delai_moyen_min: 27, satisfaction_client: 4.8, date_maj: "2026-01-12" },
  { id: 7, zone: "Strasbourg Eurométropole", livraisons_total: 3900, delai_moyen_min: 30, satisfaction_client: 4.7, date_maj: "2026-01-12" },
  { id: 8, zone: "Toulouse Capitole", livraisons_total: 5200, delai_moyen_min: 25, satisfaction_client: 4.6, date_maj: "2026-01-12" },
  { id: 9, zone: "Nice Côte d'Azur", livraisons_total: 4100, delai_moyen_min: 35, satisfaction_client: 4.4, date_maj: "2026-01-12" },
  { id: 10, zone: "Montpellier Méditerranée", livraisons_total: 3500, delai_moyen_min: 28, satisfaction_client: 4.5, date_maj: "2026-01-12" }
];

export const datasetInterne = [
  { id: "TKT-2026-001", service: "Support IT", priorite: "Haute", temps_resolution_h: 4.5, cout_intervention: 450, statut: "Clôturé" },
  { id: "TKT-2026-002", service: "Logistique", priorite: "Moyenne", temps_resolution_h: 12.0, cout_intervention: 1200, statut: "En cours" },
  { id: "TKT-2026-003", service: "RH", priorite: "Basse", temps_resolution_h: 2.0, cout_intervention: 150, statut: "Clôturé" },
  { id: "TKT-2026-004", service: "Support IT", priorite: "Critique", temps_resolution_h: 1.5, cout_intervention: 800, statut: "Clôturé" },
  { id: "TKT-2026-005", service: "Finance", priorite: "Moyenne", temps_resolution_h: 8.0, cout_intervention: 600, statut: "En attente" },
  { id: "TKT-2026-006", service: "Logistique", priorite: "Haute", temps_resolution_h: 6.0, cout_intervention: 900, statut: "En cours" },
  { id: "TKT-2026-007", service: "Marketing", priorite: "Basse", temps_resolution_h: 3.0, cout_intervention: 200, statut: "Clôturé" },
  { id: "TKT-2026-008", service: "Support IT", priorite: "Moyenne", temps_resolution_h: 5.0, cout_intervention: 500, statut: "Clôturé" },
  { id: "TKT-2026-009", service: "Juridique", priorite: "Haute", temps_resolution_h: 10.0, cout_intervention: 2500, statut: "En cours" },
  { id: "TKT-2026-010", service: "Logistique", priorite: "Critique", temps_resolution_h: 24.0, cout_intervention: 5000, statut: "Escaladé" }
];

export const datasetConfidentiel = [
  { id: "USR-8842", nom: "Dupont", prenom: "Jean", email: "j.dupont@email.com", telephone: "+33612345678", token_paiement: "tok_visa_****4242", derniere_commande: "2026-01-10" },
  { id: "USR-9931", nom: "Martin", prenom: "Sophie", email: "s.martin@email.com", telephone: "+33698765432", token_paiement: "tok_master_****1234", derniere_commande: "2026-01-11" },
  { id: "USR-1120", nom: "Bernard", prenom: "Lucas", email: "l.bernard@email.com", telephone: "+33655443322", token_paiement: "tok_amex_****9876", derniere_commande: "2026-01-09" },
  { id: "USR-4452", nom: "Petit", prenom: "Emma", email: "e.petit@email.com", telephone: "+33611223344", token_paiement: "tok_visa_****5678", derniere_commande: "2026-01-12" },
  { id: "USR-7789", nom: "Robert", prenom: "Thomas", email: "t.robert@email.com", telephone: "+33699887766", token_paiement: "tok_master_****4321", derniere_commande: "2026-01-08" },
  { id: "USR-3321", nom: "Richard", prenom: "Lea", email: "l.richard@email.com", telephone: "+33644556677", token_paiement: "tok_visa_****8765", derniere_commande: "2026-01-11" },
  { id: "USR-6654", nom: "Durand", prenom: "Hugo", email: "h.durand@email.com", telephone: "+33622334455", token_paiement: "tok_amex_****2345", derniere_commande: "2026-01-10" },
  { id: "USR-2213", nom: "Dubois", prenom: "Chloe", email: "c.dubois@email.com", telephone: "+33677889900", token_paiement: "tok_master_****6789", derniere_commande: "2026-01-12" },
  { id: "USR-5546", nom: "Moreau", prenom: "Nathan", email: "n.moreau@email.com", telephone: "+33633445566", token_paiement: "tok_visa_****3456", derniere_commande: "2026-01-09" },
  { id: "USR-8879", nom: "Laurent", prenom: "Manon", email: "m.laurent@email.com", telephone: "+33666778899", token_paiement: "tok_amex_****7890", derniere_commande: "2026-01-07" }
];

export const dataDictionary = [
  {
    dataset: "dataset_public.csv",
    classification: "Public",
    description: "Données statistiques agrégées sans informations personnelles.",
    columns: [
      { name: "id", type: "int", description: "Identifiant unique de la zone" },
      { name: "zone", type: "string", description: "Nom de la zone géographique" },
      { name: "livraisons_total", type: "int", description: "Nombre total de livraisons effectuées" },
      { name: "delai_moyen_min", type: "int", description: "Délai moyen de livraison en minutes" },
      { name: "satisfaction_client", type: "float", description: "Note moyenne de satisfaction (sur 5)" },
      { name: "date_maj", type: "date", description: "Date de dernière mise à jour" }
    ],
    protection: "Aucune restriction particulière. Intégrité à garantir."
  },
  {
    dataset: "dataset_interne.csv",
    classification: "Interne",
    description: "Données opérationnelles de l'entreprise, non destinées au public.",
    columns: [
      { name: "id", type: "string", description: "Identifiant du ticket" },
      { name: "service", type: "string", description: "Service concerné" },
      { name: "priorite", type: "string", description: "Niveau de priorité" },
      { name: "temps_resolution_h", type: "float", description: "Temps de résolution en heures" },
      { name: "cout_intervention", type: "int", description: "Coût estimé de l'intervention en euros" },
      { name: "statut", type: "string", description: "Statut actuel du ticket" }
    ],
    protection: "Accès restreint aux employés LogistiCorp/FastDeliver. Authentification requise (SSO)."
  },
  {
    dataset: "dataset_confidentiel.csv",
    classification: "Confidentiel",
    description: "Données personnelles sensibles (PII) et financières.",
    columns: [
      { name: "id", type: "string", description: "Identifiant unique utilisateur" },
      { name: "nom", type: "string", description: "Nom de famille" },
      { name: "prenom", type: "string", description: "Prénom" },
      { name: "email", type: "string", description: "Adresse email personnelle" },
      { name: "telephone", type: "string", description: "Numéro de téléphone mobile" },
      { name: "token_paiement", type: "string", description: "Token de carte bancaire masqué" },
      { name: "derniere_commande", type: "date", description: "Date de la dernière commande" }
    ],
    protection: "Chiffrement au repos et en transit. Accès sur base du moindre privilège (RBAC). Masquage des données (Data Masking) pour les non-autorisés. Logs d'accès obligatoires."
  }
];
