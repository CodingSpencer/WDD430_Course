import { useState } from 'react'
import './App.css'

interface Superhero {
  id: string;
  name: string;
  alias: string;
  emoji: string;
  power: string;
  baseStrength: number;
  color: string;
}

const HEROES: Superhero[] = [
  {
    id: 'spiderman',
    name: 'Spider-Man',
    alias: 'Peter Parker',
    emoji: '🕷️',
    power: 'Web-slinging & Spider-Sense',
    baseStrength: 82,
    color: 'from-red-500 to-blue-600',
  },
  {
    id: 'batman',
    name: 'Batman',
    alias: 'Bruce Wayne',
    emoji: '🦇',
    power: 'Martial Arts & High-Tech Gadgets',
    baseStrength: 78,
    color: 'from-slate-700 to-slate-900',
  },
  {
    id: 'wonderwoman',
    name: 'Wonder Woman',
    alias: 'Diana Prince',
    emoji: '⚔️',
    power: 'Super Strength & Lasso of Truth',
    baseStrength: 95,
    color: 'from-amber-500 to-red-600',
  },
  {
    id: 'ironman',
    name: 'Iron Man',
    alias: 'Tony Stark',
    emoji: '🚀',
    power: 'Powered Armor Suit & Flight',
    baseStrength: 88,
    color: 'from-yellow-500 to-red-700',
  },
];

export default function App() {
  const [selectedHero, setSelectedHero] = useState<Superhero>(HEROES[0]);
  const [powerBoost, setPowerBoost] = useState<number>(0);

  const handleSelectHero = (hero: Superhero) => {
    setSelectedHero (hero);
    setPowerBoost(0); // Reset boost on hero change
  };

  const handlePowerUp = () => {
    setPowerBoost((prev) => prev + 10);
  };

  const currentStrength = selectedHero.baseStrength + powerBoost;

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 font-sans">
      <h1 className="text-3xl font-extrabold mb-2 text-slate-100">
        Choose Your Hero 🦸‍♂️
      </h1>
      <p className="text-slate-400 text-sm mb-6">
        Select a superhero to inspect their stats and power them up!
      </p>

      {/* Hero Selection Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-lg mb-8">
        {HEROES.map((hero) => (
          <button
            key={hero.id}
            onClick={() => handleSelectHero(hero)}
            className={`p-3 rounded-xl border flex flex-col items-center transition-all cursor-pointer ${
              selectedHero.id === hero.id
                ? 'border-indigo-400 bg-indigo-950/60 scale-105 shadow-lg'
                : 'border-slate-800 bg-slate-900 hover:border-slate-700 opacity-70'
            }`}
          >
            <span className="text-3xl mb-1">{hero.emoji}</span>
            <span className="text-xs font-bold text-slate-200">{hero.name}</span>
          </button>
        ))}
      </div>

      {/* Selected Hero Display Card */}
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        {/* Hero Header Banner */}
        <div className={`p-6 bg-gradient-to-r ${selectedHero.color} flex items-center justify-between`}>
          <div>
            <h2 className="text-2xl font-black">{selectedHero.name}</h2>
            <p className="text-xs font-semibold text-white/80">{selectedHero.alias}</p>
          </div>
          <span className="text-5xl">{selectedHero.emoji}</span>
        </div>

        {/* Hero Details */}
        <div className="p-6 space-y-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-400 font-bold">Primary Ability</p>
            <p className="text-slate-200 font-medium">{selectedHero.power}</p>
          </div>

          {/* Strength Bar */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-400 font-bold uppercase">Power Level</span>
              <span className="font-extrabold text-amber-400">{currentStrength} PTS</span>
            </div>
            <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
              <div
                className="bg-amber-400 h-full transition-all duration-300"
                style={{ width: `${Math.min(100, currentStrength)}%` }}
              />
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={handlePowerUp}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 font-bold rounded-xl transition text-sm shadow-md active:scale-95 cursor-pointer"
          >
            ⚡ Train & Power Up (+10)
          </button>
        </div>
      </div>
    </div>
  );
}
