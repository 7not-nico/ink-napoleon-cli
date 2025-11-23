import React from 'react';
import { Box, Text } from 'ink';

export const Header = () => {
    return (
        <Box borderStyle="double" borderColor="cyan" paddingX={1} marginBottom={1}>
            <Text bold color="yellow">Napoleon's Campaign</Text>
        </Box>
    );
};
