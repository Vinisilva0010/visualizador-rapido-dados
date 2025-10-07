"use client";

import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import FileDropzone from "@/components/FileDropzone";
import DataView from "@/components/DataView";

export default function Home() {
  const [data, setData] = useState<any[] | null>(null);
  const [fileName, setFileName] = useState('');
  const [fileSize, setFileSize] = useState(0);
  const { toast } = useToast();

  const handleDataLoaded = (parsedData: any[], name: string, size: number) => {
    setData(parsedData);
    setFileName(name);
    setFileSize(size);
  };
  
  const handleClearFile = () => {
    setData(null);
    setFileName('');
    setFileSize(0);
  };
  
  const handleError = (errorMessage: string) => {
    toast({
      variant: 'destructive',
      title: 'Erro ao processar arquivo',
      description: errorMessage,
    });
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-start p-8 sm:p-12 md:p-24 bg-background text-foreground">
      <header className="w-full max-w-5xl text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
          Zanvexis - Visualizador Rápido de Dados
        </h1>
      </header>
      
      <div className="w-full max-w-5xl flex-grow flex items-center justify-center">
        {!data ? (
          <FileDropzone onDataLoaded={handleDataLoaded} onError={handleError} />
        ) : (
          <DataView 
            data={data}
            fileName={fileName}
            fileSize={fileSize}
            onClearFile={handleClearFile} 
          />
        )}
      </div>
    </main>
  );
}
