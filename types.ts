export interface PortraitStyle {
  id: string;
  title: string;
  description: string;
  prompt: string;
  icon: string;
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface GenerationResult {
  styleId: string;
  status: GenerationStatus;
  imageUrl?: string;
  error?: string;
}