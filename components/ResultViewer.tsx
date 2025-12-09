import React from 'react';
import { Download, Share2, RefreshCw } from 'lucide-react';
import { AppState } from '../types';

interface ResultViewerProps {
  resultImage: string | null;
  state: AppState;
  onRegenerate: () => void;
}

const ResultViewer: React.FC<ResultViewerProps> = ({ resultImage, state, onRegenerate }) => {
  const handleDownload = () => {
    if (resultImage) {
      const link = document.createElement('a');
      link.href = resultImage;
      link.download = `studio-gen-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  if (state === AppState.GENERATING) {
    return (
      <div className="w-full aspect-[4/3] rounded-2xl bg-slate-800/50 border border-slate-700 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 translate-x-[-150%] animate-[shimmer_2s_infinite]" />
        
        <div className="relative z-10 text-center p-8">
            <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Creating Magic...</h3>
            <p className="text-slate-400 text-sm">
              Our AI photographer is setting up the lighting and composition.
            </p>
        </div>
      </div>
    );
  }

  if (state === AppState.IDLE && !resultImage) {
    return (
      <div className="w-full aspect-[4/3] rounded-2xl bg-slate-800/30 border-2 border-dashed border-slate-700 flex flex-col items-center justify-center text-slate-500">
        <p>Generated image will appear here</p>
      </div>
    );
  }

  if (resultImage) {
    return (
      <div className="w-full space-y-4 animate-in fade-in zoom-in duration-500">
        <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-2xl group">
          <img 
            src={resultImage} 
            alt="Generated Result" 
            className="w-full h-auto object-cover"
          />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-sm">
            <button 
                onClick={handleDownload}
                className="p-3 bg-white text-slate-900 rounded-full hover:scale-110 transition-transform shadow-lg"
                title="Download"
            >
              <Download className="w-6 h-6" />
            </button>
            <button 
                className="p-3 bg-white/20 text-white rounded-full hover:bg-white/30 backdrop-blur-md transition-colors"
                title="Share"
            >
              <Share2 className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        <div className="flex justify-center">
            <button
                onClick={onRegenerate}
                className="flex items-center gap-2 text-slate-400 hover:text-white text-sm transition-colors"
            >
                <RefreshCw className="w-4 h-4" />
                Regenerate with same settings
            </button>
        </div>
      </div>
    );
  }

  if (state === AppState.ERROR) {
      return (
        <div className="w-full aspect-[4/3] rounded-2xl bg-red-900/20 border border-red-800 flex flex-col items-center justify-center text-red-200 p-6 text-center">
            <p className="font-bold mb-2">Generation Failed</p>
            <p className="text-sm opacity-80">Something went wrong with the AI service. Please try again.</p>
        </div>
      )
  }

  return null;
};

export default ResultViewer;
