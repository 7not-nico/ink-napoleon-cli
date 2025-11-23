import type { CharacterStats } from '../types/Character.js';
import type { GameEvent } from '../types/Event.js';

export interface LLMRequest {
  event: GameEvent;
  playerStats: CharacterStats;
  year: number;
}

export interface LLMResponse {
  narrative: string;
}

export const LLMService = {
  generateEventNarrative: async (request: LLMRequest): Promise<LLMResponse> => {
    // Simulate network latency
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const { event, playerStats } = request;

    // In a real implementation, we would call an API here.
    // For now, we just append some dynamic flavor text based on stats.
    let flavorText = '';
    if (playerStats.leadership > 80) {
      flavorText = '\n\nYour reputation as a brilliant leader precedes you, inspiring confidence in your men.';
    } else if (playerStats.popularity < 40) {
      flavorText = '\n\nThe men are grumbling, unsure of your command.';
    }

    return {
      narrative: `${event.description}${flavorText}`,
    };
  },
};
