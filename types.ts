export interface ScriptHistoryItem {
  id: string;
  prompt: string;
  code: string;
  timestamp: number;
}

export enum GeneratorStatus {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface GenerationResponse {
  code?: string;
  error?: string;
}