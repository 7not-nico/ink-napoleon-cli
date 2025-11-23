import { StorageService } from './src/services/StorageService.js';
import { useGameState } from './src/state/gameState.js';

console.log('Testing Save...');
await StorageService.saveGame();
console.log('Save complete.');

const file = Bun.file('savegame.json');
console.log('File exists:', await file.exists());
if (await file.exists()) {
    console.log('Content:', await file.text());
}
