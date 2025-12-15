import React, { useState, useCallback, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Header } from './components/Header';
import { PromptSidebar } from './components/PromptSidebar';
import { PreviewPanel } from './components/PreviewPanel';
import { CodePanel } from './components/CodePanel';
import { FixPanel } from './components/FixPanel';
import { geminiService } from './services/gemini';
import { AppMode, ModelType, Project } from './types';

const STORAGE_KEY = 'ai_builder_projects_v1';

const generateId = () => Math.random().toString(36).substr(2, 9);

const DEFAULT_PROJECT: Project = {
  id: 'default',
  name: 'Untitled Project',
  code: '',
  history: [],
  lastModified: Date.now()
};

// Safe Storage Helper - Runs Synchronously
const safeStorage = {
  get: (key: string, fallback: any) => {
    try {
      if (typeof window === 'undefined') return fallback;
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : fallback;
    } catch (e) {
      console.warn("LocalStorage access failed:", e);
      return fallback;
    }
  },
  set: (key: string, value: any) => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(key, JSON.stringify(value));
      }
    } catch (e) {
      console.warn("LocalStorage write failed:", e);
    }
  }
};

const App: React.FC = () => {
  // --- Synchronous State Initialization ---
  // We initialize directly from storage so UI is ready on first paint
  
  const [projects, setProjects] = useState<Project[]>(() => {
    return safeStorage.get(STORAGE_KEY, [DEFAULT_PROJECT]);
  });

  const [currentProjectId, setCurrentProjectId] = useState<string>(() => {
    const savedProjects = safeStorage.get(STORAGE_KEY, [DEFAULT_PROJECT]);
    return savedProjects[0]?.id || 'default';
  });

  const [mode, setMode] = useState<AppMode>(AppMode.DESIGN);
  const [model, setModel] = useState<ModelType>(ModelType.GEMINI_FLASH);
  const [isGenerating, setIsGenerating] = useState(false);

  // Computed: Current Active Project (Fail-safe)
  const currentProject = projects.find(p => p.id === currentProjectId) || projects[0] || DEFAULT_PROJECT;

  // --- Effects ---

  // Persistence (Side Effect Only - Does not block render)
  useEffect(() => {
    safeStorage.set(STORAGE_KEY, projects);
  }, [projects]);

  // --- Actions ---

  const handleGenerate = useCallback(async (prompt: string) => {
    setIsGenerating(true);
    
    // Optimistic Update: Add to history immediately
    setProjects(prev => prev.map(p => {
      if (p.id === currentProjectId) {
        return {
          ...p,
          history: [prompt, ...p.history],
          lastModified: Date.now(),
          name: p.name === 'Untitled Project' ? (prompt.length > 20 ? prompt.slice(0, 20) + '...' : prompt) : p.name
        };
      }
      return p;
    }));

    try {
      const generatedCode = await geminiService.generateCode(prompt, model, currentProject.code);
      
      setProjects(prev => prev.map(p => {
        if (p.id === currentProjectId) {
          return { ...p, code: generatedCode, lastModified: Date.now() };
        }
        return p;
      }));

    } catch (error) {
      console.error("Failed to generate code:", error);
    } finally {
      setIsGenerating(false);
    }
  }, [model, currentProjectId, currentProject.code]);

  const handleNewProject = () => {
    const newProject: Project = {
      id: generateId(),
      name: 'Untitled Project',
      code: '',
      history: [],
      lastModified: Date.now()
    };
    setProjects([newProject, ...projects]);
    setCurrentProjectId(newProject.id);
    setMode(AppMode.DESIGN);
  };

  const handleSwitchProject = (projectId: string) => {
    setCurrentProjectId(projectId);
    setMode(AppMode.DESIGN);
  };

  const handleDeleteProject = (projectId: string) => {
    if (projects.length <= 1) return;
    
    if (window.confirm("Delete this project?")) {
        const newProjects = projects.filter(p => p.id !== projectId);
        setProjects(newProjects);
        if (currentProjectId === projectId) {
            setCurrentProjectId(newProjects[0].id);
        }
    }
  };

  const handleClearHistory = () => {
    if(window.confirm("Clear prompt history?")) {
        setProjects(prev => prev.map(p => {
            if (p.id === currentProjectId) return { ...p, history: [] };
            return p;
        }));
    }
  };

  // --- Render ---
  
  const renderMainContent = () => {
    switch (mode) {
      case AppMode.DESIGN:
        return <PreviewPanel code={currentProject.code} isGenerating={isGenerating} />;
      case AppMode.CODE:
        return <CodePanel code={currentProject.code} />;
      case AppMode.FIX:
        return <FixPanel code={currentProject.code} isGenerating={isGenerating} />;
      default:
        return <PreviewPanel code={currentProject.code} isGenerating={isGenerating} />;
    }
  };

  // ALWAYS return UI. Never return null.
  return (
    <Layout
      header={
        <Header
          currentMode={mode}
          onModeChange={setMode}
          currentModel={model}
          onModelChange={setModel}
          isGenerating={isGenerating}
          onNewProject={handleNewProject}
        />
      }
      sidebar={
        <PromptSidebar
          onGenerate={handleGenerate}
          isGenerating={isGenerating}
          history={currentProject.history}
          onClearHistory={handleClearHistory}
          projects={projects}
          currentProjectId={currentProjectId}
          onSwitchProject={handleSwitchProject}
          onDeleteProject={handleDeleteProject}
        />
      }
      main={renderMainContent()}
    />
  );
};

export default App;