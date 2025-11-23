import React, { useState } from 'react';
import { Box, Text, useInput, useApp } from 'ink';
import { useGameState } from '../state/gameState.js';
import { StorageService } from '../services/StorageService.js';
import { Header } from './Header.js';

export const MainMenu = () => {
    const { exit } = useApp();
    const { setScreen } = useGameState();
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [view, setView] = useState<'MAIN' | 'LOAD'>('MAIN');
    const [saveFiles, setSaveFiles] = useState<string[]>([]);

    const mainOptions = ['New Game', 'Load Game', 'Exit'];

    useInput(async (_input, key) => {
        if (view === 'MAIN') {
            if (key.upArrow) {
                setSelectedIndex(Math.max(0, selectedIndex - 1));
            }
            if (key.downArrow) {
                setSelectedIndex(Math.min(mainOptions.length - 1, selectedIndex + 1));
            }
            if (key.return) {
                const selected = mainOptions[selectedIndex];
                if (selected === 'New Game') {
                    setScreen('TUTORIAL');
                }
                if (selected === 'Load Game') {
                    const saves = await StorageService.listSaves();
                    if (saves.length > 0) {
                        setSaveFiles(saves);
                        setView('LOAD');
                        setSelectedIndex(0);
                    } else {
                        // TODO: Show "No saves" message
                    }
                }
                if (selected === 'Exit') {
                    exit();
                }
            }
        } else if (view === 'LOAD') {
            if (key.upArrow) {
                setSelectedIndex(Math.max(0, selectedIndex - 1));
            }
            if (key.downArrow) {
                setSelectedIndex(Math.min(saveFiles.length - 1, selectedIndex + 1));
            }
            if (key.return) {
                const slot = saveFiles[selectedIndex];
                await StorageService.loadGame(slot);
                setScreen('GAME_LOOP');
            }
            if (key.escape) {
                setView('MAIN');
                setSelectedIndex(0);
            }
        }
    });

    return (
        <Box flexDirection="column" borderStyle="single" padding={1} borderColor="cyan">
            <Header />
            <Box flexDirection="column" marginTop={1}>
                {view === 'MAIN' ? (
                    mainOptions.map((option, index) => (
                        <Text key={option} color={selectedIndex === index ? 'green' : 'white'}>
                            {selectedIndex === index ? '> ' : '  '}
                            {option}
                        </Text>
                    ))
                ) : (
                    <>
                        <Box marginBottom={1}>
                            <Text bold>Select Save Slot:</Text>
                        </Box>
                        {saveFiles.map((file, index) => (
                            <Text key={file} color={selectedIndex === index ? 'green' : 'white'}>
                                {selectedIndex === index ? '> ' : '  '}
                                Slot {file}
                            </Text>
                        ))}
                        <Box marginTop={1}>
                            <Text color="gray">Press ESC to back</Text>
                        </Box>
                    </>
                )}
            </Box>
        </Box>
    );
};
