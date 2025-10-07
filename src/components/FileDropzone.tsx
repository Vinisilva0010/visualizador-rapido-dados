'use client';

import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import Papa from 'papaparse';
import { UploadCloud } from 'lucide-react';

interface FileDropzoneProps {
  onDataLoaded: (data: any[], fileName: string, fileSize: number) => void;
  onError: (message: string) => void;
}

export default function FileDropzone({ onDataLoaded, onError }: FileDropzoneProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {
      const fileContent = event.target?.result as string;
      
      try {
        if (file.name.endsWith('.csv')) {
          Papa.parse(fileContent, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
              if(results.errors.length > 0){
                onError(`Erro ao analisar CSV: ${results.errors[0].message}`);
                return;
              }
              onDataLoaded(results.data, file.name, file.size);
            },
            error: (error: any) => {
              onError(`Erro ao analisar CSV: ${error.message}`);
            }
          });
        } else if (file.name.endsWith('.json')) {
          const jsonData = JSON.parse(fileContent);
          onDataLoaded(Array.isArray(jsonData) ? jsonData : [jsonData], file.name, file.size);
        } else {
            onError("Formato de arquivo não suportado. Por favor, use CSV ou JSON.");
        }
      } catch (error) {
        onError("Ocorreu um erro ao processar o arquivo.");
        console.error(error);
      }
    };
    
    reader.onerror = () => {
        onError("Não foi possível ler o arquivo.");
    }

    reader.readAsText(file);
  }, [onDataLoaded, onError]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: {
        'text/csv': ['.csv'],
        'application/json': ['.json']
    },
    maxSize: 50 * 1024 * 1024, // 50MB
    onDropRejected: (fileRejections) => {
        const rejection = fileRejections[0];
        if (rejection.errors[0].code === 'file-too-large') {
            onError('O arquivo é muito grande. O tamanho máximo é 50MB.');
        } else if (rejection.errors[0].code === 'file-invalid-type') {
            onError('Formato de arquivo inválido. Por favor, use CSV ou JSON.');
        } else {
            onError(rejection.errors[0].message);
        }
    }
  });

  return (
    <div
      {...getRootProps()}
      className={`w-full max-w-3xl rounded-2xl border-2 border-dashed p-12 text-center transition-all duration-300 ${
        isDragActive 
        ? 'border-primary bg-primary/10' 
        : 'border-border hover:border-primary hover:bg-card/75'
      }`}
      aria-label="Área para soltar arquivos"
      role="button"
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center justify-center space-y-4">
        <UploadCloud className="h-20 w-20 text-muted-foreground" aria-hidden="true" />
        <p className="text-xl font-semibold text-foreground">
          Arraste e solte um arquivo CSV ou JSON aqui
        </p>
        <p className="text-muted-foreground">ou clique para selecionar um arquivo</p>
      </div>
      <p className="mt-8 text-sm text-muted-foreground">Tamanho máximo: 50MB. Todo o processamento é feito localmente.</p>
    </div>
  );
}
