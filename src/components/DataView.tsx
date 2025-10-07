'use client';

import { useMemo } from 'react';
import { analyzeData, ColumnStat } from '@/lib/analyzer';
import DataTable from './DataTable';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, FileJson, FileText, BarChart3, Table } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

interface DataViewProps {
  data: any[];
  fileName: string;
  fileSize: number;
  onClearFile: () => void;
}

export default function DataView({ data, fileName, fileSize, onClearFile }: DataViewProps) {
  const stats = useMemo(() => analyzeData(data), [data]);
  const formattedSize = (fileSize / 1024 / 1024).toFixed(2);
  const isCsv = fileName.endsWith('.csv');


  return (
    <div className="w-full animate-in fade-in-50 duration-500 space-y-8">
       <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={onClearFile} aria-label="Voltar">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-3">
             {isCsv ? <FileText className="h-8 w-8 text-accent" /> : <FileJson className="h-8 w-8 text-accent" />}
            <div>
                <h2 className="text-2xl font-bold">Arquivo: <span className="text-primary">{fileName}</span></h2>
                <p className="text-muted-foreground">{data.length.toLocaleString('pt-BR')} linhas carregadas</p>
            </div>
          </div>
        </div>
        <p className="text-sm text-muted-foreground font-mono bg-secondary px-2 py-1 rounded-md">
          {formattedSize} MB
        </p>
      </div>

      <div>
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Análise Rápida das Colunas
        </h3>
        <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex w-max space-x-4 pb-4">
              {stats.map(stat => (
                <Card key={stat.columnName} className="w-[220px] shrink-0">
                  <CardHeader><CardTitle className="text-base truncate" title={stat.columnName}>{stat.columnName}</CardTitle></CardHeader>
                  <CardContent className="text-sm space-y-1">
                    <p>Nulos: <span className="font-mono">{((stat.emptyValues / stat.totalRows) * 100).toFixed(1)}%</span></p>
                    <p>Únicos: <span className="font-mono">{stat.uniqueValues}</span></p>
                    {stat.isNumeric && stat.mean !== undefined && (
                      <>
                        <p>Média: <span className="font-mono">{stat.mean?.toFixed(2)}</span></p>
                        <p>Mín: <span className="font-mono">{stat.min}</span> / Máx: <span className="font-mono">{stat.max}</span></p>
                      </>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
        </ScrollArea>
      </div>
      
      <div>
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Table className="h-5 w-5" />
            Dados Completos
        </h3>
        <DataTable data={data} />
      </div>

    </div>
  )
}