import React from 'react';
import { AppMode, ModelType } from '../types';
import { Monitor, Code, Wrench, Cpu, Plus, Database, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  currentMode: AppMode;
  onModeChange: (mode: AppMode) => void;
  currentModel: ModelType;
  onModelChange: (model: ModelType) => void;
  isGenerating: boolean;
  onNewProject: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  currentMode, 
  onModeChange, 
  currentModel, 
  onModelChange,
  isGenerating,
  onNewProject
}) => {
  return (
    <div className="flex items-center justify-between px-3 md:px-4 h-full w-full">
      {/* Left: Brand & Actions */}
      <div className="flex items-center space-x-3 md:space-x-4">
        <div className="flex items-center gap-2 md:gap-3">
          <div className="w-7 h-7 md:w-8 md:h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20 ring-1 ring-blue-500/50">
            <Cpu size={16} className="text-white" />
          </div>
          <span className="font-bold text-sm md:text-lg tracking-tight text-gray-100 hidden sm:inline">AI Builder</span>
        </div>
        
        <div className="h-4 md:h-6 w-px bg-gray-700 mx-1 md:mx-2" />

        <button
          onClick={onNewProject}
          className="flex items-center space-x-2 px-2 md:px-3 py-1.5 rounded-md text-xs font-medium bg-gray-800 text-gray-300 hover:text-white hover:bg-gray-700 border border-gray-700 hover:border-gray-600 transition-all"
          title="Start New Project"
        >
          <Plus size={14} />
          <span className="hidden md:inline">New Project</span>
        </button>

        <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-green-900/20 border border-green-500/20 rounded-full shadow-sm shadow-green-900/10">
            <ShieldCheck size={12} className="text-green-400" />
            <span className="text-[10px] font-bold text-green-400 tracking-wide uppercase">Supabase Linked</span>
        </div>
      </div>

      {/* Center: View Modes (Visible on Desktop/Tablet) */}
      <div className="hidden md:flex bg-gray-800/80 p-1 rounded-lg border border-gray-700">
        {[
          { mode: AppMode.DESIGN, icon: Monitor, label: 'Design' },
          { mode: AppMode.CODE, icon: Code, label: 'Code' },
          { mode: AppMode.FIX, icon: Wrench, label: 'Fix' }
        ].map((item) => (
          <button
            key={item.mode}
            onClick={() => onModeChange(item.mode)}
            className={`flex items-center space-x-2 px-3 md:px-4 py-1.5 rounded-md text-xs md:text-sm font-medium transition-all ${
              currentMode === item.mode 
                ? 'bg-gray-700 text-white shadow-sm ring-1 ring-gray-600' 
                : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/50'
            }`}
          >
            <item.icon size={14} />
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Right: Model & Status */}
      <div className="flex items-center gap-2 md:gap-3">
        {isGenerating ? (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></div>
                <span className="text-xs font-medium text-blue-400">Generating...</span>
            </div>
        ) : (
            <div className="relative group">
                <select 
                    value={currentModel}
                    onChange={(e) => onModelChange(e.target.value as ModelType)}
                    className="appearance-none bg-gray-800 hover:bg-gray-750 border border-gray-700 text-xs text-gray-300 rounded-md px-3 py-1.5 pr-8 focus:outline-none focus:ring-1 focus:ring-blue-500/50 cursor-pointer transition-colors w-32 md:w-auto"
                >
                    <option value={ModelType.GEMINI_FLASH}>Gemini Flash</option>
                    <option value={ModelType.GEMINI_PRO}>Gemini Pro</option>
                </select>
                <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};