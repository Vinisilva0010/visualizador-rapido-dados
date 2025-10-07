"use client";

import { useState } from "react";
import FileDropzone from "@/components/FileDropzone";
import DataView from "@/components/DataView";

export type MockFile = {
  name: string;
  size: number;
};

export default function Home() {
  const [file, setFile] = useState<MockFile | null>(null);

  const handleFileSelect = (selectedFile: MockFile) => {
    setFile(selectedFile);
  };

  const handleClearFile = () => {
    setFile(null);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-start p-8 sm:p-12 md:p-24 bg-background text-foreground">
      <header className="w-full max-w-5xl text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
          Zanvexis - Visualizador Rápido de Dados
        </h1>
      </header>
      
      <div className="w-full max-w-5xl flex-grow flex items-center justify-center">
        {!file ? (
          <FileDropzone onFileSelect={handleFileSelect} />
        ) : (
          <DataView file={file} onClearFile={handleClearFile} />
        )}
      </div>
    </main>
  );
}
