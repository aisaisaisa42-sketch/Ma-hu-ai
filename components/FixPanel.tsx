import React, { useState } from 'react';
import { PreviewPanel } from './PreviewPanel';
import { AlertCircle, Bug, CheckCircle2, MessageSquare } from 'lucide-react';
import { geminiService } from '../services/gemini';

interface FixPanelProps {
  code: string;
  isGenerating: boolean;
}

export const FixPanel: React.FC<FixPanelProps> = ({ code, isGenerating }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const runDiagnostics = async () => {
    if (!code) return;
    setIsAnalyzing(true);
    // Simulate a check or ask AI to review the current code
    const result = await geminiService.analyzeError(code, "Perform a general code quality and best practices review for this HTML file.");
    setAnalysis(result);
    setIsAnalyzing(false);
  };

  return (
    <div className="h-full flex flex-row">
      {/* Mini Preview */}
      <div className="w-1/2 border-r border-gray-800 bg-gray-900 flex flex-col">
        <div className="h-8 bg-gray-800 border-b border-gray-700 flex items-center px-3 text-xs text-gray-400 font-medium">
            Live State
        </div>
        <div className="flex-1 relative">
             <div className="absolute inset-0 transform scale-[0.5] origin-top-left w-[200%] h-[200%]">
                <PreviewPanel code={code} isGenerating={isGenerating} />
             </div>
             {/* Overlay to prevent interaction in fix mode if desired, currently allows interaction */}
        </div>
      </div>

      {/* Diagnostics Panel */}
      <div className="w-1/2 flex flex-col bg-gray-950">
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
            <h2 className="text-sm font-semibold text-gray-200 flex items-center gap-2">
                <Bug size={16} className="text-red-400"/>
                Diagnostics & Fixes
            </h2>
            <button 
                onClick={runDiagnostics}
                disabled={isAnalyzing || !code}
                className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-xs text-white rounded border border-gray-700 transition-colors flex items-center gap-2"
            >
                {isAnalyzing ? (
                    <>
                        <div className="w-3 h-3 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        Analyzing...
                    </>
                ) : (
                    <>
                        <CheckCircle2 size={12} />
                        Run Auto-Audit
                    </>
                )}
            </button>
        </div>

        <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
            {!code ? (
                <div className="text-center text-gray-600 mt-10">
                    <AlertCircle className="mx-auto mb-2 opacity-50" size={32} />
                    <p>Generate code first to enable diagnostics.</p>
                </div>
            ) : analysis ? (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="bg-blue-900/10 border border-blue-800/30 p-4 rounded-lg">
                        <h4 className="text-blue-400 text-sm font-semibold mb-2 flex items-center gap-2">
                            <MessageSquare size={14} />
                            AI Analysis Report
                        </h4>
                        <div className="prose prose-invert prose-sm max-w-none text-gray-300 text-xs leading-relaxed whitespace-pre-wrap">
                            {analysis}
                        </div>
                    </div>
                    <div className="bg-gray-900 p-4 rounded-lg border border-gray-800">
                        <p className="text-xs text-gray-500 mb-2">How to fix issues?</p>
                        <p className="text-sm text-gray-300">
                            Switch to <strong>Design Mode</strong> and describe the specific fix in the prompt input (e.g., "Fix the mobile responsiveness of the navbar").
                        </p>
                    </div>
                </div>
            ) : (
                <div className="text-center text-gray-600 mt-10">
                    <p className="text-sm">Click "Run Auto-Audit" to scan your generated code for potential issues, accessibility improvements, and styling inconsistencies.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};