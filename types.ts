export enum AppMode {
  DESIGN = 'DESIGN',
  CODE = 'CODE',
  FIX = 'FIX'
}

export enum ModelType {
  GEMINI_FLASH = 'gemini-2.5-flash',
  GEMINI_PRO = 'gemini-3-pro-preview'
}

export interface Project {
  id: string;
  name: string;
  code: string;
  history: string[]; // User prompts
  lastModified: number;
}

export interface GeneratedCode {
  html: string;
  timestamp: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model' | 'system';
  content: string;
}

export interface GenerationConfig {
  model: ModelType;
  temperature: number;
}