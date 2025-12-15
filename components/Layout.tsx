import React, { useState } from 'react';
import { MessageSquare, LayoutTemplate } from 'lucide-react';

interface LayoutProps {
  header: React.ReactNode;
  sidebar: React.ReactNode;
  main: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ header, sidebar, main }) => {
  const [mobileTab, setMobileTab] = useState<'chat' | 'preview'>('chat');

  return (
    <div className="flex flex-col h-screen bg-[#0b0e14] text-gray-100 font-sans overflow-hidden selection:bg-blue-500/30">
      {/* Header - Sticky Top */}
      <header className="flex-none h-14 border-b border-gray-800 bg-[#161b22] z-30">
        {header}
      </header>

      {/* Main Workspace */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar / Chat Panel */}
        <aside 
          className={`
            flex flex-col border-r border-gray-800 bg-[#0d1117] transition-all duration-300 ease-in-out
            md:w-[350px] lg:w-[400px] md:relative md:flex
            ${mobileTab === 'chat' ? 'absolute inset-0 z-20 w-full' : 'hidden'}
          `}
        >
          {sidebar}
        </aside>

        {/* Preview / Workspace Panel */}
        <main 
          className={`
            flex-1 bg-black relative flex flex-col overflow-hidden
            ${mobileTab === 'preview' ? 'flex' : 'hidden md:flex'}
          `}
        >
          {main}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden flex h-14 border-t border-gray-800 bg-[#161b22] z-50">
        <button
          onClick={() => setMobileTab('chat')}
          className={`flex-1 flex flex-col items-center justify-center space-y-1 ${
            mobileTab === 'chat' ? 'text-blue-400 bg-gray-800/50' : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          <MessageSquare size={18} />
          <span className="text-[10px] font-medium uppercase tracking-wide">Prompt</span>
        </button>
        <div className="w-px bg-gray-800 h-full"></div>
        <button
          onClick={() => setMobileTab('preview')}
          className={`flex-1 flex flex-col items-center justify-center space-y-1 ${
            mobileTab === 'preview' ? 'text-blue-400 bg-gray-800/50' : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          <LayoutTemplate size={18} />
          <span className="text-[10px] font-medium uppercase tracking-wide">Preview</span>
        </button>
      </div>
    </div>
  );
};