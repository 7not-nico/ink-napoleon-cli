import type { GameEvent } from '../types/Event.js';

export const events: GameEvent[] = [
  {
    id: 'siege_of_toulon',
    title: 'The Siege of Toulon',
    year: 1793,
    description: 'Royalist forces have seized Toulon and invited the British fleet into the harbor. As a young artillery officer, you see a critical weakness in their defenses.',
    choices: [
      {
        id: 'siege_plan',
        text: 'Propose a daring plan to capture the heights of l\'Eguillette.',
        consequences: {
          stats: { leadership: 10, military: 5, popularity: 5, gold: 100 },
          narrative: 'Your plan is accepted. The British fleet is forced to evacuate. You are promoted to Brigadier General.',
        },
      },
      {
        id: 'siege_support',
        text: 'Support the existing command structure and follow orders.',
        consequences: {
          stats: { diplomacy: 5, military: 2 },
          narrative: 'The siege drags on. You gain some experience but remain obscure.',
        },
      },
    ],
  },
  {
    id: 'whiff_of_grapeshot',
    title: '13 Vendémiaire',
    year: 1795,
    description: 'Royalist insurgents threaten the National Convention. You are asked to defend the Republic.',
    choices: [
      {
        id: 'grapeshot_fire',
        text: 'Use artillery to clear the streets ("A whiff of grapeshot").',
        consequences: {
          stats: { leadership: 15, popularity: -5, armySize: 500 },
          narrative: 'The mob is dispersed. You save the Republic but are feared by the populace.',
        },
      },
      {
        id: 'grapeshot_negotiate',
        text: 'Attempt to negotiate with the Royalist leaders.',
        consequences: {
          stats: { diplomacy: 10, popularity: 5 },
          narrative: 'Negotiations fail. The Convention is overrun. Your career ends in disgrace.',
        },
      },
    ],
  },
  {
    id: 'italian_campaign',
    title: 'The Italian Campaign',
    year: 1796,
    description: 'You are given command of the Army of Italy. It is poorly equipped and demoralized.',
    choices: [
      {
        id: 'italian_speech',
        text: 'Deliver a rousing speech promising honor and riches.',
        consequences: {
          stats: { leadership: 10, popularity: 10, armySize: 2000 },
          narrative: 'The soldiers are inspired by your words. They march with renewed vigor.',
        },
      },
      {
        id: 'italian_drill',
        text: 'Focus on drilling and discipline.',
        consequences: {
          stats: { military: 10, popularity: -5, armySize: 500 },
          narrative: 'The men grumble but become a more effective fighting force.',
        },
      },
    ],
  },
  {
    id: 'egyptian_expedition',
    title: 'The Egyptian Expedition',
    year: 1798,
    description: 'To strike at British trade, you propose an expedition to Egypt.',
    choices: [
      {
        id: 'egypt_science',
        text: 'Bring scholars and scientists to study the ancient land.',
        consequences: {
          stats: { diplomacy: 10, popularity: 5, gold: -200 },
          narrative: 'The Institute of Egypt is founded, bringing prestige to France.',
        },
      },
      {
        id: 'egypt_conquest',
        text: 'Focus purely on military conquest.',
        consequences: {
          stats: { military: 10, gold: 500, armySize: -1000 },
          narrative: 'You win battles but the local population remains hostile.',
        },
      },
    ],
  },
  {
    id: 'coup_18_brumaire',
    title: 'Coup of 18 Brumaire',
    year: 1799,
    description: 'The Directory is weak and unpopular. The time is right to seize power.',
    choices: [
      {
        id: 'coup_force',
        text: 'Use the army to disperse the Council of Five Hundred.',
        consequences: {
          stats: { leadership: 15, popularity: -10, armySize: 1000 },
          narrative: 'You seize power by force. The Republic is effectively dead.',
        },
      },
      {
        id: 'coup_politics',
        text: 'Maneuver politically to be appointed First Consul.',
        consequences: {
          stats: { diplomacy: 15, popularity: 10, gold: -100 },
          narrative: 'You are hailed as the savior of the Republic.',
        },
      },
    ],
  },
  {
    id: 'crossing_alps',
    title: 'Crossing the Alps',
    year: 1800,
    description: 'The Austrians are besieging Genoa. You must cross the Alps to surprise them.',
    choices: [
      {
        id: 'alps_mule',
        text: 'Ride a mule across the Great St Bernard Pass.',
        consequences: {
          stats: { leadership: 5, popularity: 5 },
          narrative: 'A practical choice, though later paintings will show you on a rearing stallion.',
        },
      },
      {
        id: 'alps_march',
        text: 'Force march the army through the snow.',
        consequences: {
          stats: { military: 10, armySize: -500 },
          narrative: 'The crossing is brutal, but you achieve total surprise.',
        },
      },
    ],
  },
  {
    id: 'marengo',
    title: 'Battle of Marengo',
    year: 1800,
    description: 'You face the Austrian army at Marengo. The battle starts poorly.',
    choices: [
      {
        id: 'marengo_rally',
        text: 'Rally the retreating troops personally.',
        consequences: {
          stats: { leadership: 20, popularity: 10, armySize: -1000 },
          narrative: 'Your presence turns the tide, snatching victory from the jaws of defeat.',
        },
      },
      {
        id: 'marengo_desaix',
        text: 'Wait for Desaix\'s reinforcements.',
        consequences: {
          stats: { military: 5, diplomacy: 5, armySize: -500 },
          narrative: 'Desaix arrives in time to save the day, though he falls in battle.',
        },
      },
    ],
  },
];
