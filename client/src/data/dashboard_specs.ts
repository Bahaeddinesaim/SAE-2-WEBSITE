export const dashboardSpecs = {
  pages: [
    {
      title: "Page 1: Pilotage Stratégique",
      audience: "CODIR / Sponsor",
      kpis: [
        { name: "Score de Conformité Global", value: "68%", target: "100%", trend: "up" },
        { name: "Risques Résiduels Critiques", value: "3", target: "0", trend: "down" },
        { name: "Budget Consommé", value: "45k€", target: "150k€", trend: "neutral" },
        { name: "% Avancement Global", value: "35%", target: "100%", trend: "up" }
      ],
      visuals: [
        { type: "Gauge", title: "Score Conformité vs Cible" },
        { type: "Bar Chart", title: "Avancement par Chantier (Sécu, Data, Infra)" },
        { type: "Card", title: "Budget Restant" },
        { type: "Line Chart", title: "Évolution du Score de Risque" }
      ]
    },
    {
      title: "Page 2: Risques & KRI",
      audience: "RSSI / Risk Manager",
      kpis: [
        { name: "Incidents de Sécurité (Mois)", value: "12", target: "<5", trend: "down" },
        { name: "APIs Non Sécurisées", value: "8", target: "0", trend: "down" },
        { name: "Vulnérabilités Critiques", value: "5", target: "0", trend: "stable" }
      ],
      visuals: [
        { type: "Heatmap", title: "Matrice des Risques (Impact vs Probabilité)" },
        { type: "Table", title: "Top 10 Risques Critiques" },
        { type: "Area Chart", title: "Tendance des Incidents sur 6 mois" },
        { type: "Donut Chart", title: "Répartition par Type de Menace" }
      ]
    },
    {
      title: "Page 3: Adoption & Change",
      audience: "Change Manager / RH",
      kpis: [
        { name: "Taux Adoption MFA", value: "85%", target: "100%", trend: "up" },
        { name: "Employés Formés RGPD", value: "42%", target: "95%", trend: "up" },
        { name: "Exceptions Validées", value: "15", target: "<10", trend: "up" }
      ],
      visuals: [
        { type: "Funnel", title: "Parcours de Formation Sécurité" },
        { type: "Bar Chart", title: "Adoption par Département" },
        { type: "Card", title: "Nombre de Security Champions" },
        { type: "Matrix", title: "Suivi des Exceptions par Service" }
      ]
    },
    {
      title: "Page 4: Données & Migration",
      audience: "CDO / Data Architect",
      kpis: [
        { name: "% Workloads Migrés", value: "25%", target: "100%", trend: "up" },
        { name: "Données Classifiées", value: "60%", target: "100%", trend: "up" },
        { name: "Qualité Data (Score)", value: "7.5/10", target: "9/10", trend: "up" }
      ],
      visuals: [
        { type: "Pie Chart", title: "Répartition des Données par Classification" },
        { type: "Line Chart", title: "Vitesse de Migration (Go/jour)" },
        { type: "Table", title: "Anomalies de Qualité Détectées" },
        { type: "Gauge", title: "Taux de Portabilité Réussi" }
      ]
    }
  ],
  dax_measures: [
    { name: "Score_Conformite", formula: "DIVIDE(Count(Controles_OK), Count(Controles_Total), 0)" },
    { name: "Taux_Adoption_MFA", formula: "DIVIDE(Count(Users_MFA_Enabled), Count(Users_Total), 0)" },
    { name: "Risque_Residuel_Score", formula: "SUMX(Risques, Risques[Impact] * Risques[Probabilite] * (1 - Risques[Mitigation]))" },
    { name: "Budget_Variance", formula: "SUM(Budget[Reel]) - SUM(Budget[Prevu])" },
    { name: "Taux_Formation", formula: "DIVIDE(Count(Employes_Certifies), Count(Employes_Total), 0)" },
    { name: "Data_Quality_Index", formula: "AVERAGE(Data_Quality[Score])" },
    { name: "Migration_Progress", formula: "DIVIDE(SUM(Workloads[Migrated_Size]), SUM(Workloads[Total_Size]), 0)" },
    { name: "Avg_Incident_Resolution_Time", formula: "AVERAGE(Incidents[Resolution_Hours])" }
  ]
};
