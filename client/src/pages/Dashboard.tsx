import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { dashboardSpecs } from "@/data/dashboard_specs";
import { LayoutDashboard, BarChart3, PieChart, Activity, TrendingUp, TrendingDown, Minus } from "lucide-react";

export default function Dashboard() {
  const getTrendIcon = (trend: string) => {
    switch(trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-red-500" />;
      default: return <Minus className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Spécifications Dashboard Power BI</h1>
          <p className="text-muted-foreground">
            Maquettes et définitions techniques pour le tableau de bord de suivi de la migration et de la conformité.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <Tabs defaultValue="page0" className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
                {dashboardSpecs.pages.map((page, idx) => (
                  <TabsTrigger key={idx} value={`page${idx}`}>Page {idx + 1}</TabsTrigger>
                ))}
              </TabsList>

              {dashboardSpecs.pages.map((page, idx) => (
                <TabsContent key={idx} value={`page${idx}`} className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-primary">{page.title}</h2>
                    <Badge variant="secondary">Audience: {page.audience}</Badge>
                  </div>

                  {/* Mockup Visualisation */}
                  <div className="bg-slate-50 border rounded-xl p-6 shadow-inner min-h-[400px]">
                    {/* KPI Row */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      {page.kpis.map((kpi, kIdx) => (
                        <Card key={kIdx} className="bg-white shadow-sm border-none">
                          <CardContent className="p-4">
                            <div className="text-xs text-muted-foreground uppercase font-semibold mb-1">{kpi.name}</div>
                            <div className="flex items-end justify-between">
                              <div className="text-2xl font-bold text-primary">{kpi.value}</div>
                              <div className="flex items-center gap-1 text-xs">
                                {getTrendIcon(kpi.trend)}
                                <span className="text-muted-foreground">vs {kpi.target}</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    {/* Visuals Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {page.visuals.map((vis, vIdx) => (
                        <div key={vIdx} className="bg-white rounded-lg p-4 shadow-sm border border-slate-100 h-48 flex flex-col items-center justify-center relative group">
                          <div className="absolute top-3 left-3 text-xs font-bold text-slate-400 uppercase">{vis.title}</div>
                          <div className="text-slate-200 group-hover:text-slate-300 transition-colors">
                            {vis.type === 'Bar Chart' && <BarChart3 className="w-16 h-16" />}
                            {vis.type === 'Pie Chart' && <PieChart className="w-16 h-16" />}
                            {vis.type === 'Line Chart' && <Activity className="w-16 h-16" />}
                            {vis.type === 'Gauge' && <div className="w-16 h-8 border-t-4 border-l-4 border-r-4 border-slate-200 rounded-t-full" />}
                            {vis.type === 'Card' && <div className="w-16 h-10 border-2 border-slate-200 rounded" />}
                            {vis.type === 'Table' && <div className="w-16 h-12 border border-slate-200 grid grid-cols-2 gap-1 p-1"><div className="bg-slate-100"></div><div className="bg-slate-100"></div></div>}
                            {vis.type === 'Matrix' && <div className="w-16 h-16 grid grid-cols-3 gap-1"><div className="bg-slate-100"></div><div className="bg-slate-100"></div><div className="bg-slate-100"></div></div>}
                            {vis.type === 'Heatmap' && <div className="w-16 h-16 grid grid-cols-3 gap-0.5"><div className="bg-red-100"></div><div className="bg-red-200"></div><div className="bg-red-300"></div></div>}
                            {vis.type === 'Funnel' && <div className="w-12 h-16 border-l-8 border-r-8 border-b-8 border-transparent border-t-[30px] border-t-slate-200" />}
                            {vis.type === 'Donut Chart' && <div className="w-16 h-16 rounded-full border-4 border-slate-200" />}
                            {vis.type === 'Area Chart' && <Activity className="w-16 h-16 fill-slate-100" />}
                          </div>
                          <Badge variant="outline" className="mt-4 bg-slate-50">{vis.type}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <Card className="bg-primary text-primary-foreground border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Mesures DAX
                </CardTitle>
                <CardDescription className="text-blue-200">Formules clés pour le modèle de données.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {dashboardSpecs.dax_measures.map((measure, i) => (
                  <div key={i} className="bg-white/10 p-3 rounded border border-white/20">
                    <div className="font-mono text-xs font-bold text-secondary mb-1">{measure.name}</div>
                    <div className="font-mono text-[10px] text-blue-100 break-all opacity-80">
                      {measure.formula}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm uppercase tracking-wider">Modèle de Données</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground list-disc pl-4">
                  <li>Schéma en étoile (Star Schema)</li>
                  <li>Table de faits centrale : <strong>Incidents</strong>, <strong>Migrations</strong></li>
                  <li>Dimensions : <strong>Temps</strong>, <strong>Département</strong>, <strong>Type Risque</strong></li>
                  <li>RLS (Row Level Security) par département</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
