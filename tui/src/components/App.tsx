import React from 'react';
import { MainMenu } from './MainMenu.js';
import { GameLoop } from './GameLoop.js';
import { Tutorial } from './Tutorial.js';
import { useGameState } from '../state/gameState.js';
import { Text, Box } from 'ink';

export const App = () => {
    const { currentScreen } = useGameState();

    let content;
    switch (currentScreen) {
        case 'MAIN_MENU':
            content = <MainMenu />;
            break;
        case 'GAME_LOOP':
            content = <GameLoop />;
            break;
        case 'TUTORIAL':
            content = <Tutorial />;
            break;
        case 'CHARACTER_CREATION':
            content = (
                <Box borderStyle="round" borderColor="green" padding={1}>
                    <Text>Character Creation (TODO)</Text>
                </Box>
            );
            break;
        default:
            content = <Text>Unknown Screen</Text>;
    }

    return content;
};
