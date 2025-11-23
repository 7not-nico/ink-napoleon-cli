import { events } from '../data/events.js';
import { useGameState } from '../state/gameState.js';
import type { Choice } from '../types/Event.js';
import { LLMService } from '../services/LLMService.js';

export const EventEngine = {
  getNextEvent: () => {
    const { year, history } = useGameState.getState();
    
    // Find the next unplayed event
    // Sort events by year first to ensure we pick the earliest available
    const availableEvent = events
      .sort((a, b) => a.year - b.year)
      .find((e) => {
        // Check if event has already happened using history.some with object destructuring
        const hasHappened = history.some((entry) => entry.eventId === e.id);
        return !hasHappened && e.year >= year;
      });

    if (availableEvent && availableEvent.year > year) {
        useGameState.getState().advanceYear(availableEvent.year - year);
    }

    if (availableEvent) {
      const { setNarrative, playerStats, year } = useGameState.getState();
      
      // Narrative generation is handled in getNextEvent
      useGameState.getState().setNarrative(null);

      // Call LLM Service
      LLMService.generateEventNarrative({
        event: availableEvent,
        playerStats,
        year
      }).then((response) => {
        setNarrative(response.narrative);
      });
    }

    return availableEvent || null;
  },

    selectChoice: (choiceId: string) => {
        const { currentEventId, updateStats, setEvent, advanceYear, addToHistory, setNarrative } = useGameState.getState();
        const event = events.find((e) => e.id === currentEventId);
        if (!event) return;

        const choice = event.choices.find((c) => c.id === choiceId);
        if (!choice) return;

        if (choice.consequences.stats) {
            updateStats(choice.consequences.stats);
        }
        
        setNarrative(null); // Clear narrative for next event

        addToHistory({
            eventId: event.id,
            choiceId: choice.id,
            year: event.year,
            narrative: choice.consequences.narrative || '',
        });

        // Advance game
        const nextEvent = EventEngine.getNextEvent();
        if (nextEvent) {
            setEvent(nextEvent.id);
            // Year is updated in getNextEvent logic or we can sync it here if needed
            // But getNextEvent finds the next event based on history, so we just set it.
        } else {
            setEvent(null); // End of game
        }
    },
};
