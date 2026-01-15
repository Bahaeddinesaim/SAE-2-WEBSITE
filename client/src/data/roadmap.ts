export const roadmapPhases = [
  {
    horizon: "0-6 Mois",
    focus: "Fondations & Sécurité Immédiate (Quick Wins)",
    actions: [
      {
        title: "Sécurisation des APIs FastDeliver",
        owner: "Cloud Sec Lead",
        effort: "20 JH",
        cost: "15k€",
        impact: "Critique",
        deliverable: "API Gateway + WAF + Rate Limiting en place",
        dependencies: "Aucune"
      },
      {
        title: "Politique de Classification & Registre RGPD",
        owner: "DPO",
        effort: "15 JH",
        cost: "10k€",
        impact: "Légal",
        deliverable: "Politique validée + Registre des traitements initialisé",
        dependencies: "Audit des données"
      },
      {
        title: "Intégration IAM (Azure AD)",
        owner: "Identity Lead",
        effort: "30 JH",
        cost: "25k€",
        impact: "Sécurité",
        deliverable: "SSO activé pour admins + MFA généralisé",
        dependencies: "Inventaire utilisateurs"
      }
    ]
  },
  {
    horizon: "6-12 Mois",
    focus: "Standardisation & Intégration",
    actions: [
      {
        title: "Déploiement SIEM & SOC",
        owner: "CISO",
        effort: "45 JH",
        cost: "60k€",
        impact: "Détection",
        deliverable: "Azure Sentinel connecté + Playbooks de réponse incidents",
        dependencies: "Logging centralisé"
      },
      {
        title: "Migration Data Warehouse Unifié",
        owner: "CDO",
        effort: "60 JH",
        cost: "80k€",
        impact: "Business",
        deliverable: "Pipelines ETL FastDeliver vers DWH Oracle opérationnels",
        dependencies: "Architecture Data validée"
      },
      {
        title: "Programme de Sensibilisation Cyber",
        owner: "Change Manager",
        effort: "10 JH/mois",
        cost: "20k€",
        impact: "Culture",
        deliverable: "90% des employés formés + Campagne Phishing",
        dependencies: "Aucune"
      }
    ]
  },
  {
    horizon: "12-24 Mois",
    focus: "Optimisation & Innovation",
    actions: [
      {
        title: "Gouvernance Automatisée (Purview)",
        owner: "Data Gov Lead",
        effort: "50 JH",
        cost: "50k€",
        impact: "Efficacité",
        deliverable: "Catalogage auto + Lineage de bout en bout",
        dependencies: "Migration DWH terminée"
      },
      {
        title: "Architecture Zero Trust Complète",
        owner: "CISO",
        effort: "100 JH",
        cost: "120k€",
        impact: "Stratégique",
        deliverable: "Micro-segmentation + Accès conditionnel avancé",
        dependencies: "Maturité IAM"
      },
      {
        title: "Certification ISO 27001 Étendue",
        owner: "Compliance Mgr",
        effort: "40 JH",
        cost: "30k€",
        impact: "Confiance",
        deliverable: "Périmètre FastDeliver certifié",
        dependencies: "Tous les contrôles en place"
      }
    ]
  }
];

export const changeManagementStrategy = {
  messages_cles: [
    "La sécurité est un accélérateur, pas un frein.",
    "Protéger nos clients, c'est protéger notre croissance.",
    "L'agilité reste notre ADN, la robustesse devient notre atout."
  ],
  plan_formation: [
    "Ateliers 'Security Champions' pour les devs FastDeliver",
    "E-learning gamifié pour tous les employés",
    "Simulations de crise pour le management"
  ],
  policy_as_code: "Intégration des règles de sécurité directement dans les pipelines CI/CD (Azure DevOps) pour ne pas ralentir les déploiements.",
  gestion_resistances: "Identifier les leaders d'opinion chez FastDeliver et les impliquer dans la co-construction des règles."
};
