import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { architectureComponents, architectureFlows, securityControls } from "@/data/architecture";
import { Shield, Server, Network, Lock, ArrowRightLeft } from "lucide-react";

export default function Architecture() {
  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Architecture Cible (To-Be)</h1>
          <p className="text-muted-foreground">
            Modélisation de l'infrastructure unifiée LogistiCorp & FastDeliver avec zones de confiance et contrôles de sécurité.
          </p>
        </div>

        <div className="rounded-xl overflow-hidden border bg-card shadow-sm">
          <div className="relative h-64 md:h-80 bg-black">
            <img 
              src="/images/architecture-concept.jpg" 
              alt="Architecture Diagram" 
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded text-xs backdrop-blur-sm">
              Vue Conceptuelle
            </div>
          </div>
        </div>

        <Tabs defaultValue="components" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="components">Composants & Zones</TabsTrigger>
            <TabsTrigger value="flows">Flux & Protocoles</TabsTrigger>
            <TabsTrigger value="controls">Contrôles Sécurité</TabsTrigger>
          </TabsList>

          <TabsContent value="components" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {architectureComponents.map((category, idx) => (
                <Card key={idx} className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      {idx === 0 && <Server className="w-5 h-5 text-primary" />}
                      {idx === 1 && <Shield className="w-5 h-5 text-secondary" />}
                      {idx === 2 && <Network className="w-5 h-5 text-blue-500" />}
                      {category.category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-4">
                      {category.items.map((item, i) => (
                        <li key={i} className="flex items-start justify-between border-b pb-2 last:border-0">
                          <div>
                            <div className="font-medium">{item.name}</div>
                            <div className="text-xs text-muted-foreground">{item.type}</div>
                          </div>
                          <div className="flex flex-col items-end gap-1">
                            <Badge variant="outline" className="text-[10px]">{item.zone}</Badge>
                            <span className={`text-[10px] font-bold ${
                              item.status === 'New' ? 'text-green-600' : 
                              item.status === 'To Secure' ? 'text-amber-600' : 'text-muted-foreground'
                            }`}>
                              {item.status}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <Card className="bg-muted/30 border-dashed">
              <CardHeader>
                <CardTitle className="text-sm uppercase tracking-wider text-muted-foreground">Légende des Zones</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span>Internet (Untrusted)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  <span>DMZ / API Gateway</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span>Cloud Prod (Trusted)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-purple-900"></div>
                  <span>Data Zone (Highly Restricted)</span>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="flows" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Matrice des Flux Principaux</CardTitle>
                <CardDescription>Analyse des communications inter-systèmes et protocoles associés.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                      <tr>
                        <th className="px-6 py-3">Source</th>
                        <th className="px-6 py-3"><ArrowRightLeft className="w-4 h-4 mx-auto" /></th>
                        <th className="px-6 py-3">Destination</th>
                        <th className="px-6 py-3">Protocole</th>
                        <th className="px-6 py-3">Type</th>
                      </tr>
                    </thead>
                    <tbody>
                      {architectureFlows.map((flow, i) => (
                        <tr key={i} className="bg-card border-b hover:bg-muted/50 transition-colors">
                          <td className="px-6 py-4 font-medium">{flow.source}</td>
                          <td className="px-6 py-4 text-center text-muted-foreground">→</td>
                          <td className="px-6 py-4 font-medium">{flow.target}</td>
                          <td className="px-6 py-4 font-mono text-xs text-primary">{flow.protocol}</td>
                          <td className="px-6 py-4">
                            <Badge variant="secondary" className="font-normal">{flow.type}</Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="controls" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {securityControls.map((control, i) => (
                <Card key={i} className="border-l-4 border-l-secondary">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2 font-bold text-lg">
                        <Lock className="w-5 h-5 text-secondary" />
                        {control.control}
                      </div>
                      <Badge variant={control.status === 'Critical' ? 'destructive' : 'outline'}>
                        {control.status}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Appliqué sur : <span className="font-medium text-foreground">{control.target}</span>
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
