import React from 'react';
import { Camera, Zap, LogOut } from 'lucide-react';

interface HeaderProps {
  usageCount: number;
  maxFreeUsage: number;
  isLoggedIn: boolean;
  onLoginClick: () => void;
  onLogoutClick: () => void;
  userEmail?: string | null;
}

const Header: React.FC<HeaderProps> = ({ 
  usageCount, 
  maxFreeUsage, 
  isLoggedIn, 
  onLoginClick,
  onLogoutClick,
  userEmail
}) => {
  const remaining = Math.max(0, maxFreeUsage - usageCount);

  return (
    <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary/20 p-2 rounded-lg">
            <Camera className="w-6 h-6 text-primary" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            StudioGen AI
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          {!isLoggedIn ? (
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-slate-800 rounded-full border border-slate-700">
              <span className="text-xs font-medium text-slate-400">Free Credits:</span>
              <span className={`text-xs font-bold ${remaining === 0 ? 'text-red-400' : 'text-primary'}`}>
                {remaining}/{maxFreeUsage}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
              <Zap className="w-3 h-3 text-indigo-400" fill="currentColor" />
              <span className="text-xs font-bold text-indigo-300">PRO UNLIMITED</span>
            </div>
          )}

          {!isLoggedIn ? (
             <button 
               onClick={onLoginClick}
               className="text-sm font-medium text-white bg-primary hover:bg-primary/90 px-4 py-2 rounded-lg transition-colors shadow-lg shadow-primary/20"
             >
               Sign In
             </button>
          ) : (
            <div className="flex items-center gap-3">
                <div 
                    title={userEmail || "User"}
                    className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-xs font-bold text-white shadow-lg cursor-default"
                >
                {userEmail ? userEmail[0].toUpperCase() : 'U'}
                </div>
                <button
                    onClick={onLogoutClick}
                    className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                    title="Sign Out"
                >
                    <LogOut className="w-4 h-4" />
                </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
