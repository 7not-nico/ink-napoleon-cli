import { create } from 'zustand';
import type { CharacterStats } from '../types/Character.js';
import { napoleon } from '../data/characters.js';

export type Screen = 'MAIN_MENU' | 'CHARACTER_CREATION' | 'GAME_LOOP' | 'TUTORIAL';

interface HistoryEntry {
  eventId: string;
  choiceId: string;
  year: number;
  narrative: string;
}

interface GameState {
  currentScreen: Screen;
  playerStats: CharacterStats;
  year: number;
  currentEventId: string | null;
  history: HistoryEntry[];
  isGeneratingNarrative: boolean;
  currentNarrative: string | null;

  setScreen: (screen: Screen) => void;
  updateStats: (changes: Partial<CharacterStats>) => void;
  setEvent: (eventId: string | null) => void;
  advanceYear: (years: number) => void;
  addToHistory: (entry: HistoryEntry) => void;
  resetGame: () => void;
  setNarrative: (narrative: string | null) => void;
  loadState: (state: Partial<GameState>) => void;
}

export const useGameState = create<GameState>((set) => ({
  currentScreen: 'MAIN_MENU',
  setScreen: (screen) => set({ currentScreen: screen }),

  playerStats: { ...napoleon.stats },
  year: 1793,
  currentEventId: null,
  history: [],
  isGeneratingNarrative: false,
  currentNarrative: null,

  updateStats: (changes) =>
    set((state) => {
      const newStats = { ...state.playerStats };
      for (const key in changes) {
        const k = key as keyof CharacterStats;
        if (changes[k] !== undefined) {
          newStats[k] = (newStats[k] || 0) + (changes[k] || 0);
        }
      }
      return { playerStats: newStats };
    }),

  setEvent: (eventId) => set({ currentEventId: eventId }),
  setNarrative: (narrative) => set({ currentNarrative: narrative, isGeneratingNarrative: false }),
  advanceYear: (years) => set((state) => ({ year: state.year + years })),
  addToHistory: (entry) => set((state) => ({ history: [...state.history, entry] })),
  
  loadState: (savedState) => set((state) => ({
    ...state,
    ...savedState,
    // Ensure we don't overwrite screen or actions
    currentScreen: 'GAME_LOOP', 
  })),

  resetGame: () => set({
    currentScreen: 'MAIN_MENU',
    playerStats: {
      ...napoleon.stats, // Keep base stats from napoleon
      military: 0, // Override military to 0
      diplomacy: 0, // Override diplomacy to 0
      popularity: 0, // Override popularity to 0
    },
    year: 1793,
    currentEventId: null,
    history: [],
    isGeneratingNarrative: false,
    currentNarrative: null,
  }),
}));
