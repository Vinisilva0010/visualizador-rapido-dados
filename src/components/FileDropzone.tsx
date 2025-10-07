import type { FC } from 'react';
import { UploadCloud } from 'lucide-react';
import type { MockFile } from '@/app/page';

type FileDropzoneProps = {
  onFileSelect: (file: MockFile) => void;
};

const FileDropzone: FC<FileDropzoneProps> = ({ onFileSelect }) => {
  // Mock file upload on click to demonstrate state change
  const handleMockUpload = () => {
    onFileSelect({ name: 'vendas_anuais.csv', size: 1234000 });
  };

  return (
    <div
      onClick={handleMockUpload}
      className="w-full max-w-3xl cursor-pointer rounded-2xl border-2 border-dashed border-border bg-card/50 p-12 text-center transition-all duration-300 hover:border-primary hover:bg-card/75"
      aria-label="Área para soltar arquivos"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleMockUpload()}
    >
      <div className="flex flex-col items-center justify-center space-y-4">
        <UploadCloud className="h-20 w-20 text-muted-foreground" aria-hidden="true" />
        <p className="text-xl font-semibold text-foreground">
          Arraste e solte um arquivo CSV ou JSON aqui
        </p>
        <p className="text-muted-foreground">ou clique para selecionar um arquivo</p>
      </div>
      <p className="mt-8 text-sm text-muted-foreground">Tamanho máximo: 50MB</p>
    </div>
  );
};

export default FileDropzone;
