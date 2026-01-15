import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, AlertTriangle, Activity, Lock, Map, Database, LayoutDashboard } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";

export default function Home() {
  // Optional: use authentication if needed
  // const { user, loading, error, isAuthenticated, logout } = useAuth();

  return (
    <Layout>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="relative rounded-xl overflow-hidden bg-primary text-primary-foreground shadow-xl">
          <div className="absolute inset-0 bg-[url('/images/hero-banner.jpg')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
          <div className="relative z-10 p-8 md:p-12 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-secondary-foreground text-xs font-bold uppercase tracking-wider mb-4 border border-secondary/30">
              Programme Stratégique
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
              Gouvernance Data & <br/>Cybersécurité Unifiée
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl leading-relaxed">
              Cadre de référence pour la fusion LogistiCorp & FastDeliver. 
              Sécuriser l'innovation sans freiner l'agilité.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/roadmap">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white border-none shadow-lg shadow-secondary/20">
                  Voir la Roadmap
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link href="/architecture">
                <Button size="lg" variant="outline" className="bg-transparent border-white/30 text-white hover:bg-white/10">
                  Explorer l'Architecture
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Key Metrics / Context */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Contexte</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1">Fusion Stratégique</div>
              <p className="text-sm text-muted-foreground">
                Intégration d'une startup agile (FastDeliver) dans un groupe historique (LogistiCorp).
              </p>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-secondary shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Risque Majeur</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1 text-destructive flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Fuite de Données
              </div>
              <p className="text-sm text-muted-foreground">
                APIs exposées et absence de classification des données clients sensibles.
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Objectif</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-green-600" />
                Confiance Zero Trust
              </div>
              <p className="text-sm text-muted-foreground">
                Alignement ISO 27001 tout en préservant le Time-to-Market.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Deliverables Preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
              <Activity className="w-6 h-6 text-primary" />
              Livrables Clés
            </h2>
            <p className="text-muted-foreground">
              Accédez directement aux ressources produites pour la SAE.
            </p>
            
            <div className="grid gap-4">
              <Link href="/architecture">
                <div className="group flex items-center gap-4 p-4 rounded-lg border bg-card hover:border-primary/50 transition-all cursor-pointer shadow-sm hover:shadow-md">
                  <div className="p-3 rounded-full bg-blue-100 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Map className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold group-hover:text-primary transition-colors">Architecture Cible</h3>
                    <p className="text-sm text-muted-foreground">Cartographie des flux, zones et contrôles.</p>
                  </div>
                  <ArrowRight className="ml-auto w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link href="/datasets">
                <div className="group flex items-center gap-4 p-4 rounded-lg border bg-card hover:border-primary/50 transition-all cursor-pointer shadow-sm hover:shadow-md">
                  <div className="p-3 rounded-full bg-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                    <Database className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold group-hover:text-purple-600 transition-colors">Jeux de Données</h3>
                    <p className="text-sm text-muted-foreground">3 datasets classifiés (Public, Interne, Confidentiel).</p>
                  </div>
                  <ArrowRight className="ml-auto w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link href="/dashboard">
                <div className="group flex items-center gap-4 p-4 rounded-lg border bg-card hover:border-primary/50 transition-all cursor-pointer shadow-sm hover:shadow-md">
                  <div className="p-3 rounded-full bg-amber-100 text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                    <LayoutDashboard className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold group-hover:text-amber-600 transition-colors">Dashboard Power BI</h3>
                    <p className="text-sm text-muted-foreground">Spécifications des KPIs et visuels de pilotage.</p>
                  </div>
                  <ArrowRight className="ml-auto w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link href="/roadmap">
                <div className="group flex items-center gap-4 p-4 rounded-lg border bg-card hover:border-primary/50 transition-all cursor-pointer shadow-sm hover:shadow-md">
                  <div className="p-3 rounded-full bg-green-100 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold group-hover:text-green-600 transition-colors">Roadmap Opérationnelle</h3>
                    <p className="text-sm text-muted-foreground">Plan d'action sur 6, 12 et 24 mois.</p>
                  </div>
                  <ArrowRight className="ml-auto w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </div>
          </div>

          <div className="relative rounded-xl overflow-hidden border bg-card shadow-sm">
            <img src="/images/architecture-concept.jpg" alt="Architecture Concept" className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-lg font-bold mb-2">Vision Architecturale</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Une approche hybride sécurisée connectant le legacy robuste de LogistiCorp avec l'agilité cloud de FastDeliver.
                Le modèle repose sur une DMZ stricte, une gestion des identités unifiée (Azure AD) et une ségrégation des données par zone de confiance.
              </p>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-muted rounded text-xs font-medium">Azure Cloud</span>
                <span className="px-2 py-1 bg-muted rounded text-xs font-medium">Zero Trust</span>
                <span className="px-2 py-1 bg-muted rounded text-xs font-medium">API Gateway</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
