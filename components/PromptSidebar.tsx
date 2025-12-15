import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, History, Trash2, ArrowRight, Folder, Plus, MessageSquare } from 'lucide-react';
import { Project } from '../types';

interface PromptSidebarProps {
  onGenerate: (prompt: string) => void;
  isGenerating: boolean;
  history: string[];
  onClearHistory: () => void;
  // Project Props
  projects: Project[];
  currentProjectId: string;
  onSwitchProject: (id: string) => void;
  onDeleteProject: (id: string) => void;
}

export const PromptSidebar: React.FC<PromptSidebarProps> = ({ 
  onGenerate, 
  isGenerating, 
  history,
  onClearHistory,
  projects,
  currentProjectId,
  onSwitchProject,
  onDeleteProject
}) => {
  const [prompt, setPrompt] = useState('');
  const [showProjects, setShowProjects] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (prompt.trim() && !isGenerating) {
      onGenerate(prompt);
      setPrompt('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 200) + 'px';
    }
  }, [prompt]);

  // If viewing project list, show that
  if (showProjects) {
      return (
          <div className="flex flex-col h-full bg-[#0d1117]">
             <div className="p-4 border-b border-gray-800 flex items-center justify-between">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <Folder size={14} /> Projects
                </h3>
                <button onClick={() => setShowProjects(false)} className="text-xs text-blue-400 hover:text-blue-300">
                    Back to Chat
                </button>
             </div>
             <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {projects.map(p => (
                    <div 
                        key={p.id}
                        onClick={() => { onSwitchProject(p.id); setShowProjects(false); }}
                        className={`p-3 rounded-lg flex items-center justify-between group cursor-pointer border transition-all ${
                            p.id === currentProjectId 
                            ? 'bg-blue-900/20 border-blue-500/30 text-blue-100' 
                            : 'bg-[#161b22] border-gray-800 text-gray-400 hover:border-gray-700'
                        }`}
                    >
                        <div className="flex-1 truncate">
                            <div className="text-sm font-medium truncate">{p.name || 'Untitled'}</div>
                            <div className="text-[10px] text-gray-500 mt-1">
                                {new Date(p.lastModified).toLocaleDateString()}
                            </div>
                        </div>
                        <button 
                            onClick={(e) => { e.stopPropagation(); onDeleteProject(p.id); }}
                            className="p-1.5 opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 transition-opacity"
                        >
                            <Trash2 size={12} />
                        </button>
                    </div>
                ))}
             </div>
          </div>
      );
  }

  return (
    <div className="flex flex-col h-full bg-[#0d1117] relative">
      {/* Project Header */}
      <div className="flex-none p-3 border-b border-gray-800 flex items-center justify-between bg-[#161b22]">
         <div 
            onClick={() => setShowProjects(true)}
            className="flex items-center gap-2 cursor-pointer hover:bg-gray-800 rounded px-2 py-1 transition-colors max-w-[70%]"
         >
             <Folder size={14} className="text-gray-500 flex-none" />
             <span className="text-xs font-semibold text-gray-300 truncate">
                 {projects.find(p => p.id === currentProjectId)?.name || 'Untitled'}
             </span>
         </div>
         <button 
             onClick={() => setShowProjects(true)}
             className="text-[10px] text-gray-500 hover:text-gray-300 border border-gray-800 px-2 py-1 rounded bg-gray-900"
         >
             Switch
         </button>
      </div>

      {/* History Section */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5 custom-scrollbar pb-32">
        <div className="flex items-center justify-between sticky top-0 bg-[#0d1117] z-10 py-2">
            <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                <History size={12} />
                Project History
            </h3>
            {history.length > 0 && (
                <button 
                    onClick={onClearHistory} 
                    className="text-[10px] text-gray-600 hover:text-red-400 transition-colors px-2 py-1 rounded hover:bg-gray-800/50"
                >
                    CLEAR
                </button>
            )}
        </div>
        
        {history.length === 0 ? (
            <div className="mt-8 flex flex-col items-center justify-center text-center p-6 border border-gray-800 border-dashed rounded-xl bg-gray-900/30">
                <Sparkles size={24} className="text-gray-700 mb-3" />
                <p className="text-sm text-gray-400 font-medium">Start Building</p>
                <p className="text-xs text-gray-600 mt-1 max-w-[200px]">Describe your idea below to generate a full web application.</p>
            </div>
        ) : (
            <div className="space-y-3">
                {history.map((h, i) => (
                    <div 
                        key={i} 
                        onClick={() => setPrompt(h)}
                        className="group relative bg-[#161b22] hover:bg-[#1f242c] border border-gray-800 hover:border-gray-700 rounded-lg p-3 text-sm text-gray-300 transition-all cursor-pointer shadow-sm hover:shadow-md"
                    >
                        <div className="line-clamp-3 text-xs leading-relaxed opacity-90">{h}</div>
                        <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <ArrowRight size={12} className="text-blue-400" />
                        </div>
                    </div>
                ))}
            </div>
        )}
      </div>

      {/* Input Section - Sticky Bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800 bg-[#0d1117]/95 backdrop-blur-sm z-20">
        <form onSubmit={handleSubmit} className="relative group">
          <div className="relative bg-[#161b22] rounded-xl border border-gray-700 shadow-lg focus-within:ring-1 focus-within:ring-blue-500/50 focus-within:border-blue-500 transition-all overflow-hidden">
            <textarea
                ref={textareaRef}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Describe your app..."
                className="w-full bg-transparent text-gray-200 text-sm p-3 pr-12 outline-none resize-none min-h-[50px] max-h-[200px] custom-scrollbar placeholder:text-gray-600 leading-relaxed"
                disabled={isGenerating}
                rows={1}
            />
            <div className="absolute right-2 bottom-2">
                <button
                    type="submit"
                    disabled={!prompt.trim() || isGenerating}
                    className={`p-1.5 rounded-lg transition-all flex items-center justify-center ${
                    prompt.trim() && !isGenerating
                        ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-md'
                        : 'bg-gray-800 text-gray-600 cursor-not-allowed'
                    }`}
                >
                    {isGenerating ? (
                        <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    ) : (
                        <Send size={14} />
                    )}
                </button>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between px-1">
             <span className="text-[10px] text-gray-500 font-medium">
                {isGenerating ? 'Generating code...' : 'Press Enter to generate'}
             </span>
             <div className="flex items-center gap-1.5">
                <span className="text-[10px] bg-gray-800 text-gray-500 px-1.5 py-0.5 rounded border border-gray-700">Supabase Enabled</span>
             </div>
          </div>
        </form>
      </div>
    </div>
  );
};