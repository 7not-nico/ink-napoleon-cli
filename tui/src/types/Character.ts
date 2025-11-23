export interface CharacterStats {
  leadership: number;
  military: number;
  diplomacy: number;
  popularity: number;
  gold: number;
  armySize: number;
}

export interface Character {
  id: string;
  name: string;
  role: string;
  description: string;
  stats: CharacterStats;
  traits: string[];
}
