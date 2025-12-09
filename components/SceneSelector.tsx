import React from 'react';
import { ScenePreset } from '../types';
import { Sparkles, CheckCircle2, Circle } from 'lucide-react';

interface SceneSelectorProps {
  presets: ScenePreset[];
  selectedPresetId: string | null;
  onSelect: (id: string) => void;
  customPrompt: string;
  onCustomPromptChange: (text: string) => void;
}

const SceneSelector: React.FC<SceneSelectorProps> = ({ 
  presets, 
  selectedPresetId, 
  onSelect,
  customPrompt,
  onCustomPromptChange
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-accent" />
          Choose Environment
        </h3>
        <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
          {presets.map((preset) => {
            const isSelected = selectedPresetId === preset.id;
            return (
              <button
                key={preset.id}
                onClick={() => onSelect(preset.id)}
                className={`
                  w-full flex items-start gap-3 p-4 rounded-xl border text-left transition-all duration-200 group
                  ${isSelected 
                    ? 'bg-primary/10 border-primary shadow-[0_0_15px_rgba(99,102,241,0.15)]' 
                    : 'bg-slate-800/50 border-slate-700 hover:border-slate-500 hover:bg-slate-800'
                  }
                `}
              >
                <div className={`mt-0.5 flex-shrink-0 transition-colors ${isSelected ? 'text-primary' : 'text-slate-600 group-hover:text-slate-400'}`}>
                  {isSelected ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                </div>
                <div>
                  <p className={`font-medium mb-1 transition-colors ${isSelected ? 'text-white' : 'text-slate-200 group-hover:text-white'}`}>
                    {preset.name}
                  </p>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {preset.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2 pt-2 border-t border-slate-800">
        <label className="text-sm font-medium text-slate-400 block mt-4">Or Describe Your Own Scene</label>
        <textarea
          value={customPrompt}
          onChange={(e) => onCustomPromptChange(e.target.value)}
          placeholder="e.g. Floating in zero gravity with neon blue lighting..."
          className="w-full h-24 bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none transition-all"
        />
      </div>
    </div>
  );
};

export default SceneSelector;
