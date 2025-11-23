import { useGameState } from '../state/gameState.js';
import { readdir } from 'node:fs/promises';

const SAVE_DIR = './';
const SAVE_PREFIX = 'save_';

export const StorageService = {
  async listSaves(): Promise<string[]> {
    try {
      const files = await readdir(SAVE_DIR);
      return files
        .filter((f) => f.startsWith(SAVE_PREFIX) && f.endsWith('.json'))
        .map((f) => f.replace(SAVE_PREFIX, '').replace('.json', ''));
    } catch (error) {
      console.error('Failed to list saves:', error);
      return [];
    }
  },

  async saveGame(slot: string = '1'): Promise<void> {
    const state = useGameState.getState();
    const data = {
      playerStats: state.playerStats,
      year: state.year,
      currentEventId: state.currentEventId,
      history: state.history,
      currentNarrative: state.currentNarrative,
    };

    const filename = `${SAVE_PREFIX}${slot}.json`;
    await Bun.write(filename, JSON.stringify(data, null, 2));
  },

  async loadGame(slot: string = '1'): Promise<boolean> {
    const filename = `${SAVE_PREFIX}${slot}.json`;
    const file = Bun.file(filename);

    if (await file.exists()) {
      const data = await file.json();
      
      // Ideally, we should add a loadState action to the store.
      // But for now, let's use the existing actions where possible or direct set if we add a load action.
      // Actually, let's add a loadState action to GameState to make this clean.
      useGameState.getState().loadState(data);
      return true;
    }
    return false;
  },
};
