import React, { useCallback, useState } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelect: (base64: string | null) => void;
  selectedImage: string | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, selectedImage }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback((file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelect(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      alert('Please upload a valid image file (PNG recommended for transparency).');
    }
  }, [onImageSelect]);

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  if (selectedImage) {
    return (
      <div className="w-full relative group">
        <div className="aspect-square w-full bg-[url('https://www.transparenttextures.com/patterns/checkerboard.png')] bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl relative">
          <img 
            src={selectedImage} 
            alt="Product" 
            className="w-full h-full object-contain p-4"
          />
          <button 
            onClick={() => onImageSelect(null)}
            className="absolute top-2 right-2 p-2 bg-red-500/90 text-white rounded-full hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-center text-slate-400 text-sm mt-2">Original Product</p>
      </div>
    );
  }

  return (
    <div
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      className={`
        aspect-square w-full border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300
        ${isDragging 
          ? 'border-primary bg-primary/10 scale-[1.02]' 
          : 'border-slate-700 bg-slate-800/50 hover:bg-slate-800 hover:border-slate-500'
        }
      `}
    >
      <label className="flex flex-col items-center justify-center w-full h-full cursor-pointer">
        <div className="p-4 bg-slate-900 rounded-full mb-4 shadow-lg">
            <Upload className={`w-8 h-8 ${isDragging ? 'text-primary' : 'text-slate-400'}`} />
        </div>
        <p className="text-lg font-medium text-slate-200 mb-1">Upload Product</p>
        <p className="text-sm text-slate-500 text-center px-4">
          Drop your PNG here or click to browse<br/>
          <span className="text-xs opacity-70">(Transparent background recommended)</span>
        </p>
        <input 
          type="file" 
          className="hidden" 
          accept="image/png, image/jpeg, image/webp" 
          onChange={handleInputChange}
        />
      </label>
    </div>
  );
};

export default ImageUploader;
