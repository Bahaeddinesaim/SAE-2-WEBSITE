export const architectureComponents = [
  {
    category: "Business & Applications",
    items: [
      { name: "FastDeliver Mobile App", type: "Frontend", status: "Existing", zone: "Internet" },
      { name: "LogistiCorp ERP (SAP)", type: "Backend", status: "Existing", zone: "Internal Network" },
      { name: "Oracle DWH", type: "Data", status: "Existing", zone: "Data Zone" },
      { name: "Azure Functions API", type: "Backend", status: "To Secure", zone: "Cloud Prod" },
      { name: "Cosmos DB", type: "Data", status: "To Secure", zone: "Data Zone" }
    ]
  },
  {
    category: "Security & Governance",
    items: [
      { name: "Azure API Management", type: "Security", status: "New", zone: "DMZ / API Gateway" },
      { name: "Azure Key Vault", type: "Security", status: "New", zone: "Security Zone" },
      { name: "Azure AD (Entra ID)", type: "IAM", status: "Integration", zone: "Security Zone" },
      { name: "Azure Sentinel (SIEM)", type: "Monitoring", status: "New", zone: "Management Zone" },
      { name: "Purview", type: "Governance", status: "New", zone: "Management Zone" }
    ]
  },
  {
    category: "Infrastructure",
    items: [
      { name: "Azure VNet", type: "Network", status: "New", zone: "Cloud Prod" },
      { name: "ExpressRoute / VPN", type: "Network", status: "New", zone: "Hybrid Link" },
      { name: "WAF (Web App Firewall)", type: "Security", status: "New", zone: "DMZ" }
    ]
  }
];

export const architectureFlows = [
  { source: "Client Mobile", target: "WAF", protocol: "HTTPS (TLS 1.3)", type: "External Traffic" },
  { source: "WAF", target: "API Management", protocol: "HTTPS", type: "Filtered Traffic" },
  { source: "API Management", target: "Azure Functions", protocol: "Internal HTTPS", type: "App Logic" },
  { source: "Azure Functions", target: "Cosmos DB", protocol: "Private Link", type: "Data Access" },
  { source: "Azure Functions", target: "Key Vault", protocol: "Managed Identity", type: "Secret Retrieval" },
  { source: "LogistiCorp ERP", target: "Oracle DWH", protocol: "SQL*Net", type: "ETL Legacy" },
  { source: "Cosmos DB", target: "Oracle DWH", protocol: "Azure Data Factory", type: "ETL Modern" },
  { source: "All Systems", target: "Sentinel SIEM", protocol: "Syslog/API", type: "Logging" }
];

export const securityControls = [
  { control: "MFA (Multi-Factor Auth)", target: "All Admin & Remote Access", status: "Critical" },
  { control: "RBAC (Role-Based Access)", target: "Azure Resources & Data", status: "Critical" },
  { control: "Encryption at Rest", target: "Cosmos DB & Oracle DWH", status: "Standard" },
  { control: "Rate Limiting", target: "Public APIs", status: "Critical" },
  { control: "DLP (Data Loss Prevention)", target: "Outbound Emails & Files", status: "Planned" }
];
