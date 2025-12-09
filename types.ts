export interface ScenePreset {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  prompt: string;
}

export interface GeneratedResult {
  imageUrl: string;
  promptUsed: string;
  timestamp: number;
}

export enum AppState {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}
