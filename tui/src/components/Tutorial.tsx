import React, { useState } from 'react';
import { Box, Text, useInput } from 'ink';
import { useGameState } from '../state/gameState.js';

const steps = [
    {
        title: 'Welcome to Napoleon\'s Campaign',
        content: 'You are about to embark on a journey through the life of Napoleon Bonaparte. Your choices will shape history.',
    },
    {
        title: 'Stats',
        content: 'Your character has 4 key stats:\n\n- Leadership: Your ability to command and inspire.\n- Military: Your tactical and strategic genius.\n- Diplomacy: Your skill in negotiation and politics.\n- Popularity: How much the people and army love you.',
    },
    {
        title: 'Events',
        content: 'Each year, historical events will occur. You must choose how to react. Your choices will affect your stats and the course of the campaign.',
    },
    {
        title: 'Good Luck!',
        content: 'Press Enter to begin your campaign.',
    },
];

export const Tutorial = () => {
    const { setScreen } = useGameState();
    const [stepIndex, setStepIndex] = useState(0);

    useInput((_input, key) => {
        if (key.return) {
            if (stepIndex < steps.length - 1) {
                setStepIndex(stepIndex + 1);
            } else {
                setScreen('GAME_LOOP');
            }
        }
    });

    const step = steps[stepIndex];

    return (
        <Box flexDirection="column" borderStyle="double" borderColor="cyan" padding={1}>
            <Box marginBottom={1}>
                <Text bold underline color="yellow">{step?.title}</Text>
            </Box>
            <Text>{step?.content}</Text>
            <Box marginTop={1}>
                <Text color="gray">Press Enter to continue...</Text>
            </Box>
        </Box>
    );
};
