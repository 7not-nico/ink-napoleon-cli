import React, { useEffect, useState } from 'react';
import { Box, Text, useInput } from 'ink';
import { useGameState } from '../state/gameState.js';
import { EventEngine } from '../engine/EventEngine.js';
import { events } from '../data/events.js';
import { Header } from './Header.js';
import { StorageService } from '../services/StorageService.js';

export const GameLoop = () => {
    const { currentEventId, setEvent, playerStats, year, isGeneratingNarrative, currentNarrative } = useGameState();
    const [selectedIndex, setSelectedIndex] = useState(0);

    useEffect(() => {
        if (!currentEventId) {
            const nextEvent = EventEngine.getNextEvent();
            if (nextEvent) {
                setEvent(nextEvent.id);
                setSelectedIndex(0);
            }
        }
    }, [currentEventId, year, setEvent]);

    const currentEvent = events.find((e) => e.id === currentEventId);

    const [savedMessage, setSavedMessage] = useState<string | null>(null);
    const [isSaving, setIsSaving] = useState(false);

    useInput(async (input, key) => {
        if (isSaving) {
            if (key.escape) {
                setIsSaving(false);
                return;
            }
            if (input && /^[1-9]$/.test(input)) {
                await StorageService.saveGame(input);
                setSavedMessage(`Game Saved to Slot ${input}!`);
                setTimeout(() => setSavedMessage(null), 2000);
                setIsSaving(false);
            }
            return;
        }

        if (!currentEvent || isGeneratingNarrative) return;

        if (input === 's') {
            setIsSaving(true);
            return;
        }

        if (key.upArrow) {
            setSelectedIndex(Math.max(0, selectedIndex - 1));
        }
        if (key.downArrow) {
            setSelectedIndex(Math.min(currentEvent.choices.length - 1, selectedIndex + 1));
        }
        if (key.return && currentEvent && currentEvent.choices[selectedIndex]) {
            EventEngine.selectChoice(currentEvent.choices[selectedIndex].id);
        }
    });

    if (!currentEvent) {
        return (
            <Box borderStyle="round" borderColor="gray" padding={1}>
                <Text>Year: {year}</Text>
                <Text> No significant events this year.</Text>
            </Box>
        );
    }

    return (
        <Box flexDirection="column" borderStyle="round" borderColor="yellow" padding={1}>
            <Header />
            <Box justifyContent="space-between" marginBottom={1}>
                <Text bold>Year: {year}</Text>
                <Box flexDirection="column" alignItems="flex-end">
                    <Text>
                        Ldr: {playerStats.leadership} | Mil: {playerStats.military} | Dip: {playerStats.diplomacy} | Pop: {playerStats.popularity}
                    </Text>
                    <Text color="yellow">
                        Gold: {playerStats.gold} | Army: {playerStats.armySize}
                    </Text>
                </Box>
            </Box>

            <Box borderStyle="single" borderColor="white" padding={1} marginBottom={1}>
                <Text bold underline>{currentEvent.title}</Text>
                {isGeneratingNarrative ? (
                    <Text color="green">Generating narrative...</Text>
                ) : (
                    <Text>{currentNarrative || currentEvent.description}</Text>
                )}
            </Box>

            <Box flexDirection="column">
                {currentEvent.choices.map((choice, index) => (
                    <Text key={choice.id} color={selectedIndex === index ? 'green' : 'white'}>
                        {selectedIndex === index ? '> ' : '  '}
                        {choice.text}
                    </Text>
                ))}
            </Box>

            <Box marginTop={1}>
                {isSaving ? (
                    <Text color="yellow" bold>Enter Slot Number (1-9) or ESC to cancel...</Text>
                ) : (
                    <Text color="gray">Press 's' to save game.</Text>
                )}
                {savedMessage && <Text color="green" bold> {savedMessage}</Text>}
            </Box>
        </Box>
    );
};
