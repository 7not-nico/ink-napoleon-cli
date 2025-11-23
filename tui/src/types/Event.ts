import type { CharacterStats } from './Character.js';

export interface Consequence {
  stats?: Partial<CharacterStats>;
  nextEventId?: string;
  narrative?: string;
}

export interface Choice {
  id: string;
  text: string;
  consequences: Consequence;
}

export interface GameEvent {
  id: string;
  title: string;
  description: string;
  year: number;
  choices: Choice[];
  conditions?: {
    minStats?: Partial<CharacterStats>;
    requiredEventId?: string;
  };
}
