import React from 'react';
import { Copy, Check } from 'lucide-react';

interface CodePanelProps {
  code: string;
}

export const CodePanel: React.FC<CodePanelProps> = ({ code }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-full flex flex-col bg-[#0d1117]">
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-800 bg-gray-900">
        <span className="text-xs font-mono text-gray-400">index.html</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium text-gray-300 hover:bg-gray-800 hover:text-white transition-colors border border-gray-700 hover:border-gray-600"
        >
          {copied ? <Check size={12} className="text-green-500" /> : <Copy size={12} />}
          {copied ? 'Copied!' : 'Copy Code'}
        </button>
      </div>
      <div className="flex-1 overflow-auto custom-scrollbar relative group">
        <pre className="p-4 text-sm font-mono text-gray-300 leading-relaxed">
          <code>{code || '<!-- No code generated yet -->'}</code>
        </pre>
      </div>
    </div>
  );
};