import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { datasetPublic, datasetInterne, datasetConfidentiel, dataDictionary } from "@/data/datasets";
import { FileText, Shield, Eye, EyeOff, Lock } from "lucide-react";

export default function Datasets() {
  const getClassificationColor = (cls: string) => {
    switch(cls) {
      case 'Public': return 'bg-green-100 text-green-800 border-green-200';
      case 'Interne': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Confidentiel': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getClassificationIcon = (cls: string) => {
    switch(cls) {
      case 'Public': return <Eye className="w-4 h-4 mr-1" />;
      case 'Interne': return <EyeOff className="w-4 h-4 mr-1" />;
      case 'Confidentiel': return <Lock className="w-4 h-4 mr-1" />;
      default: return <FileText className="w-4 h-4 mr-1" />;
    }
  };

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Jeux de Données & Classification</h1>
          <p className="text-muted-foreground">
            Exemples de datasets fictifs illustrant la politique de classification des données (Public, Interne, Confidentiel).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {dataDictionary.map((dict, idx) => (
            <Card key={idx} className="flex flex-col h-full">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg font-bold">{dict.dataset}</CardTitle>
                  <Badge variant="outline" className={getClassificationColor(dict.classification)}>
                    {getClassificationIcon(dict.classification)}
                    {dict.classification}
                  </Badge>
                </div>
                <CardDescription className="mt-2">{dict.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col gap-4">
                <div className="text-sm bg-muted/50 p-3 rounded-md border">
                  <span className="font-semibold block mb-1 text-xs uppercase text-muted-foreground">Protection Requise</span>
                  {dict.protection}
                </div>
                <div className="mt-auto">
                  <span className="font-semibold text-xs uppercase text-muted-foreground mb-2 block">Structure</span>
                  <div className="flex flex-wrap gap-1">
                    {dict.columns.map((col, i) => (
                      <span key={i} className="text-[10px] px-2 py-1 bg-secondary/10 text-secondary-foreground rounded border border-secondary/20 font-mono">
                        {col.name}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="public" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="public" className="data-[state=active]:bg-green-50 data-[state=active]:text-green-700">Dataset Public</TabsTrigger>
            <TabsTrigger value="interne" className="data-[state=active]:bg-amber-50 data-[state=active]:text-amber-700">Dataset Interne</TabsTrigger>
            <TabsTrigger value="confidentiel" className="data-[state=active]:bg-red-50 data-[state=active]:text-red-700">Dataset Confidentiel</TabsTrigger>
          </TabsList>

          <TabsContent value="public">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-green-600" />
                  Aperçu des Données Publiques
                </CardTitle>
                <CardDescription>Données statistiques agrégées, sans risque pour la vie privée.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      {Object.keys(datasetPublic[0]).map((key) => (
                        <TableHead key={key} className="capitalize">{key.replace(/_/g, ' ')}</TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {datasetPublic.map((row, i) => (
                      <TableRow key={i}>
                        {Object.values(row).map((val, j) => (
                          <TableCell key={j}>{val}</TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="interne">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <EyeOff className="w-5 h-5 text-amber-600" />
                  Aperçu des Données Internes
                </CardTitle>
                <CardDescription>Données opérationnelles sensibles, accès restreint aux employés.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      {Object.keys(datasetInterne[0]).map((key) => (
                        <TableHead key={key} className="capitalize">{key.replace(/_/g, ' ')}</TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {datasetInterne.map((row, i) => (
                      <TableRow key={i}>
                        {Object.values(row).map((val, j) => (
                          <TableCell key={j}>{val}</TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="confidentiel">
            <Card className="border-red-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-700">
                  <Lock className="w-5 h-5" />
                  Aperçu des Données Confidentielles
                </CardTitle>
                <CardDescription>Données PII et financières. <span className="font-bold text-red-600">Notez le masquage des tokens bancaires.</span></CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      {Object.keys(datasetConfidentiel[0]).map((key) => (
                        <TableHead key={key} className="capitalize">{key.replace(/_/g, ' ')}</TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {datasetConfidentiel.map((row, i) => (
                      <TableRow key={i}>
                        {Object.entries(row).map(([key, val], j) => (
                          <TableCell key={j} className={key === 'token_paiement' ? 'font-mono text-xs bg-red-50 text-red-600 rounded px-2' : ''}>
                            {val}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
