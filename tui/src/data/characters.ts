import type { Character } from '../types/Character.js';

export const napoleon: Character = {
  id: 'napoleon',
  name: 'Napoleon Bonaparte',
  role: 'General',
  description: 'A brilliant military strategist and ambitious leader.',
  stats: {
    leadership: 85,
    military: 95,
    diplomacy: 60,
    popularity: 70,
    gold: 1000,
    armySize: 5000,
  },
  traits: ['Ambitious', 'Brilliant Tactician', 'Charismatic'],
};

export const josephine: Character = {
  id: 'josephine',
  name: 'Joséphine de Beauharnais',
  role: 'Wife',
  description: 'A socialite with significant influence in French society.',
  stats: {
    leadership: 50,
    military: 10,
    diplomacy: 90,
    popularity: 80,
    gold: 500,
    armySize: 0,
  },
  traits: ['Charming', 'Influential', 'Extravagant'],
};

export const characters = [napoleon, josephine];
