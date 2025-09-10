
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Paperclip, Image, Video, File } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface FileUploadProps {
  onFileSelect: (file: File) => void;
}

const FileUpload = ({ onFileSelect }: FileUploadProps) => {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Vérifier la taille du fichier
    const maxSize = file.type.startsWith('image/') ? 5 * 1024 * 1024 : // 5MB pour images
                   file.type.startsWith('video/') ? 30 * 1024 * 1024 : // 30MB pour vidéos
                   10 * 1024 * 1024; // 10MB pour autres fichiers

    if (file.size > maxSize) {
      toast({
        title: "Fichier trop volumineux",
        description: `La taille maximale est de ${maxSize / (1024 * 1024)}MB`,
        variant: "destructive"
      });
      return;
    }

    onFileSelect(file);
    setIsOpen(false);
    
    // Reset input
    event.target.value = '';
  };

  const triggerFileInput = (accept: string) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = accept;
    input.onchange = (ev: Event) => {
      const target = ev.target as HTMLInputElement;
      const file = target.files?.[0];
      if (!file) return;

      // Vérifier la taille du fichier
      const maxSize = file.type.startsWith('image/') ? 5 * 1024 * 1024 : // 5MB pour images
                     file.type.startsWith('video/') ? 30 * 1024 * 1024 : // 30MB pour vidéos
                     10 * 1024 * 1024; // 10MB pour autres fichiers

      if (file.size > maxSize) {
        toast({
          title: "Fichier trop volumineux",
          description: `La taille maximale est de ${maxSize / (1024 * 1024)}MB`,
          variant: "destructive"
        });
        return;
      }

      onFileSelect(file);
      setIsOpen(false);
    };
    input.click();
  };

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Paperclip className="w-4 h-4" />
      </Button>

      {isOpen && (
        <div className="absolute bottom-full left-0 mb-2 bg-white border rounded-lg shadow-lg p-2 space-y-1 z-10">
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start"
            onClick={() => triggerFileInput('image/*')}
          >
            <Image className="w-4 h-4 mr-2" />
            Image
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start"
            onClick={() => triggerFileInput('video/*')}
          >
            <Video className="w-4 h-4 mr-2" />
            Vidéo
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start"
            onClick={() => triggerFileInput('.pdf,.doc,.docx,.txt')}
          >
            <File className="w-4 h-4 mr-2" />
            Document
          </Button>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
