import React, { useEffect, useRef } from 'react';
import { Command, Database } from 'lucide-react';

interface PreviewPanelProps {
  code: string;
  isGenerating: boolean;
}

export const PreviewPanel: React.FC<PreviewPanelProps> = ({ code, isGenerating }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (iframeRef.current && code) {
        try {
            const doc = iframeRef.current.contentDocument;
            if (doc) {
                doc.open();
                doc.write(code);
                doc.close();
            }
        } catch (e) {
            console.error("Preview render failed:", e);
        }
    }
  }, [code]);

  if (!code) {
    return (
        <div className="h-full w-full flex flex-col items-center justify-center bg-[#050505] text-gray-500 select-none">
            <div className="flex flex-col items-center gap-6 max-w-md text-center p-8">
                <div className="w-20 h-20 bg-gray-900 rounded-2xl flex items-center justify-center border border-gray-800 shadow-2xl relative group">
                    <Command size={40} strokeWidth={1.5} className="text-gray-700 group-hover:text-blue-500 transition-colors" />
                    <div className="absolute -bottom-2 -right-2 bg-green-900/90 text-green-400 p-1.5 rounded-full border border-green-800 shadow-lg" title="Supabase Ready">
                        <Database size={12} />
                    </div>
                </div>
                <div className="space-y-2">
                    <h2 className="text-xl font-medium text-gray-300">Ready to Build</h2>
                    <p className="text-sm text-gray-600 leading-relaxed">
                        Supabase is connected. Try building a backend-aware app:
                        <br/>
                        <span className="text-blue-500/80">"Create a chat app that saves messages"</span>
                    </p>
                </div>
                <div className="flex gap-4 text-xs font-mono text-gray-700 mt-8">
                    <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]"></span>DB Connected</span>
                    <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-900 border border-blue-700"></span>v1.0.0</span>
                </div>
            </div>
        </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#111] relative shadow-2xl">
        {isGenerating && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] z-50 flex items-center justify-center transition-all duration-300">
                 <div className="bg-[#161b22] text-gray-200 px-6 py-3 rounded-xl text-sm font-medium shadow-2xl flex items-center gap-3 border border-gray-700 ring-1 ring-black/50">
                    <div className="relative">
                        <div className="w-3 h-3 bg-blue-500 rounded-full animate-ping absolute inset-0 opacity-75"></div>
                        <div className="w-3 h-3 bg-blue-500 rounded-full relative"></div>
                    </div>
                    <span>Generating Application...</span>
                 </div>
            </div>
        )}
      <iframe
        ref={iframeRef}
        title="Live Preview"
        className="w-full h-full border-none bg-white"
        sandbox="allow-scripts allow-same-origin allow-forms allow-modals"
      />
    </div>
  );
};