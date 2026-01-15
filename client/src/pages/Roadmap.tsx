import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { roadmapPhases, changeManagementStrategy } from "@/data/roadmap";
import { Calendar, CheckCircle2, Clock, Users, Euro, ArrowRight, Lightbulb, ShieldAlert } from "lucide-react";

export default function Roadmap() {
  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Roadmap Opérationnelle</h1>
          <p className="text-muted-foreground">
            Plan de transformation sur 24 mois : Sécurisation, Standardisation, Optimisation.
          </p>
        </div>

        <div className="relative rounded-xl overflow-hidden border bg-card shadow-sm mb-8">
          <div className="relative h-48 bg-black">
            <img 
              src="/images/roadmap-vision.jpg" 
              alt="Roadmap Vision" 
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent flex items-center p-8">
              <div className="max-w-lg">
                <h2 className="text-2xl font-bold text-white mb-2">Vision 2028</h2>
                <p className="text-gray-300">
                  D'une startup agile à risque vers une entreprise intégrée, sécurisée et certifiée, sans perte de vélocité.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
          {roadmapPhases.map((phase, idx) => (
            <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              
              {/* Icon Marker */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-primary text-slate-500 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Clock className="w-5 h-5" />
              </div>
              
              {/* Content Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4">
                <Card className="border-l-4 border-l-primary shadow-md hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <Badge variant="secondary" className="mb-2">{phase.horizon}</Badge>
                      <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Phase {idx + 1}</span>
                    </div>
                    <CardTitle className="text-xl text-primary">{phase.focus}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4 mt-2">
                      {phase.actions.map((action, aIdx) => (
                        <div key={aIdx} className="bg-muted/30 p-3 rounded border border-muted hover:border-primary/30 transition-colors">
                          <div className="flex justify-between items-start mb-1">
                            <h4 className="font-bold text-sm">{action.title}</h4>
                            <Badge variant={action.impact === 'Critique' ? 'destructive' : 'outline'} className="text-[10px] h-5">
                              {action.impact}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-green-600" />
                            {action.deliverable}
                          </p>
                          <div className="flex items-center gap-3 text-[10px] text-muted-foreground border-t pt-2 mt-2">
                            <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {action.owner}</span>
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {action.effort}</span>
                            <span className="flex items-center gap-1"><Euro className="w-3 h-3" /> {action.cost}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          ))}
        </div>

        {/* Change Management Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="bg-slate-900 text-white border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-yellow-400" />
                Stratégie de Conduite du Changement
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-bold text-yellow-400 text-sm uppercase mb-2">Messages Clés</h4>
                <ul className="space-y-2">
                  {changeManagementStrategy.messages_cles.map((msg, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                      <ArrowRight className="w-4 h-4 mt-0.5 text-yellow-400 shrink-0" />
                      {msg}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-yellow-400 text-sm uppercase mb-2">Plan de Formation</h4>
                <ul className="space-y-2">
                  {changeManagementStrategy.plan_formation.map((msg, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 text-green-400 shrink-0" />
                      {msg}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-l-4 border-l-purple-500">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-purple-500" />
                  Gestion des Résistances
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {changeManagementStrategy.gestion_resistances}
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-blue-500">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-500" />
                  Policy-as-Code
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {changeManagementStrategy.policy_as_code}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
