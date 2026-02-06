import React from 'react';
import { X, Upload } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ImagePreviewProps {
  imageUrl: string | null;
  onRemove: () => void;
  className?: string;
}

export const ImagePreview: React.FC<ImagePreviewProps> = ({
  imageUrl,
  onRemove,
  className,
}) => {
  if (!imageUrl) {
    return null;
  }

  return (
    <div className={cn('relative group', className)}>
      <div className="relative overflow-hidden rounded-xl border-2 border-gray-200 bg-gray-50">
        <img
          src={imageUrl}
          alt="Product preview"
          className="w-full h-48 object-cover"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
          <button
            type="button"
            onClick={onRemove}
            className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
            aria-label="Remove image"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
      <p className="mt-2 text-xs text-gray-500 text-center">
        Hover untuk hapus gambar
      </p>
    </div>
  );
};

export interface FileUploadProps {
  onFileSelect: (file: File) => void;
  accept?: string;
  maxSizeMB?: number;
  disabled?: boolean;
  error?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  onFileSelect,
  accept = 'image/jpeg,image/jpg,image/png,image/webp',
  maxSizeMB = 5,
  disabled = false,
  error,
}) => {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = React.useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    if (disabled) return;

    const file = e.dataTransfer.files[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
        disabled={disabled}
      />

      <div
        onClick={() => !disabled && inputRef.current?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          'border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200',
          isDragging && !disabled && 'border-primary bg-primary/5 scale-105',
          !isDragging && !disabled && 'border-gray-300 hover:border-primary hover:bg-gray-50',
          disabled && 'border-gray-200 bg-gray-100 cursor-not-allowed opacity-50'
        )}
      >
        <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        <p className="text-sm font-medium text-text-dark mb-1">
          Klik untuk upload atau drag & drop
        </p>
        <p className="text-xs text-gray-500">
          JPG, PNG, atau WEBP (Max {maxSizeMB}MB)
        </p>
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
};
