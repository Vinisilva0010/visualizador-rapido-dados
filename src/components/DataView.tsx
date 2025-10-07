import type { FC } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, BarChart3, FileJson, FileText } from 'lucide-react';
import type { MockFile } from '@/app/page';

type DataViewProps = {
  file: MockFile;
  onClearFile: () => void;
};

const DataView: FC<DataViewProps> = ({ file, onClearFile }) => {
  const formattedSize = (file.size / 1024 / 1024).toFixed(2);
  const mockRowCount = 1234;
  const isCsv = file.name.endsWith('.csv');

  return (
    <div className="w-full animate-in fade-in-50 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={onClearFile} aria-label="Voltar">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-3">
             {isCsv ? <FileText className="h-8 w-8 text-accent" /> : <FileJson className="h-8 w-8 text-accent" />}
            <div>
              <p className="text-sm text-muted-foreground">Exibindo dados de:</p>
              <h2 className="text-xl font-semibold">
                {file.name} ({mockRowCount.toLocaleString()} linhas)
              </h2>
            </div>
          </div>
        </div>
        <p className="text-sm text-muted-foreground font-mono bg-secondary px-2 py-1 rounded-md">
          {formattedSize} MB
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
            <Card className="h-full bg-card/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  Visualização da Tabela
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center h-96 rounded-lg border border-dashed border-border bg-background/50">
                  <p className="text-muted-foreground">A tabela interativa aparecerá aqui</p>
                </div>
              </CardContent>
            </Card>
        </div>

        <div>
            <Card className="bg-card/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <BarChart3 className="h-5 w-5" />
                  Análise Rápida
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Card className="bg-secondary/50">
                  <CardHeader className="p-4">
                    <CardTitle className="text-base font-medium">Coluna 'ID_Produto'</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-0 text-sm text-muted-foreground">
                    <p>Tipo: Numérico</p>
                    <p>Valores únicos: 897</p>
                    <p>Ausentes: 0 (0%)</p>
                  </CardContent>
                </Card>
                <Card className="bg-secondary/50">
                  <CardHeader className="p-4">
                    <CardTitle className="text-base font-medium">Coluna 'Categoria'</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-0 text-sm text-muted-foreground">
                    <p>Tipo: Categórico</p>
                    <p>Valores únicos: 12</p>
                    <p>Ausentes: 15 (1.2%)</p>
                  </CardContent>
                </Card>
                 <Card className="bg-secondary/50">
                  <CardHeader className="p-4">
                    <CardTitle className="text-base font-medium">Coluna 'Preço'</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-0 text-sm text-muted-foreground">
                    <p>Tipo: Numérico (Decimal)</p>
                    <p>Média: R$ 87,54</p>
                    <p>Desvio Padrão: R$ 32,10</p>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
};

export default DataView;
