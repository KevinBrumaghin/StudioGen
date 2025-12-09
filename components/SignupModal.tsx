import React from 'react';
import { X, Check, Lock, Zap } from 'lucide-react';

interface SignupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSimulateLogin: () => void;
}

const SignupModal: React.FC<SignupModalProps> = ({ isOpen, onClose, onSimulateLogin }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden transform transition-all scale-100 animate-in fade-in zoom-in duration-200">
        
        {/* Header Graphic */}
        <div className="h-32 bg-gradient-to-br from-indigo-600 to-purple-700 relative flex items-center justify-center">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-30"></div>
            <div className="bg-white/20 p-4 rounded-full backdrop-blur-md shadow-xl border border-white/30">
                <Lock className="w-8 h-8 text-white" />
            </div>
            <button 
                onClick={onClose}
                className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
            >
                <X className="w-5 h-5" />
            </button>
        </div>

        <div className="p-8">
            <h2 className="text-2xl font-bold text-white text-center mb-2">Free Limit Reached</h2>
            <p className="text-slate-400 text-center mb-8 text-sm">
                You've used your 5 free photoshoots. Create an account to unlock unlimited generations and high-res downloads.
            </p>

            <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 text-sm text-slate-300">
                    <div className="p-1 bg-green-500/20 rounded-full"><Check className="w-3 h-3 text-green-400" /></div>
                    Unlimited AI Generations
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-300">
                    <div className="p-1 bg-green-500/20 rounded-full"><Check className="w-3 h-3 text-green-400" /></div>
                    4K Ultra-HD Exports
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-300">
                    <div className="p-1 bg-green-500/20 rounded-full"><Check className="w-3 h-3 text-green-400" /></div>
                    Commercial Usage Rights
                </div>
            </div>

            <button
                onClick={onSimulateLogin}
                className="w-full py-3 bg-white hover:bg-slate-100 text-slate-900 font-bold rounded-xl transition-colors flex items-center justify-center gap-2 mb-3"
            >
                <img src="https://www.google.com/favicon.ico" alt="G" className="w-4 h-4" />
                Sign Up with Google
            </button>
            
            <p className="text-center text-xs text-slate-500 mt-4">
                By continuing, you agree to our Terms of Service.
            </p>
        </div>
      </div>
    </div>
  );
};

export default SignupModal;