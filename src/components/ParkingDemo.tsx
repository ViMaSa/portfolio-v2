"use client";

import { useState } from "react";

const garages = ["Cottage Grove", "Tropicana"];
const levels = ["Level 1", "Level 2"];
const initial = [[1, 4, 5, 8], [2, 3, 6], [1, 2, 3, 5, 6, 7], [1, 8]];

export default function ParkingDemo() {
  const [garage, setGarage] = useState(0);
  const [level, setLevel] = useState(0);
  const [lots, setLots] = useState(initial);
  const index = garage * levels.length + level;
  const taken = lots[index];

  function toggle(stall: number) {
    setLots(previous => previous.map((row, i) => {
      if (i !== index) return row;
      return row.includes(stall) ? row.filter(n => n !== stall) : [...row, stall];
    }));
  }

  return (
    <section className="lab" aria-labelledby="parking-title">
      <p className="eyebrow">Interactive sample · Simulated data</p>
      <h2 id="parking-title">Find an open space</h2>
      <p>Try a simplified eight-space layout. Select a space to simulate a car arriving or leaving. Each level remembers your changes until you reset or reload.</p>
      <div className="lab-controls">
        <label>Garage
          <select value={garage} onChange={e => setGarage(Number(e.target.value))}>
            {garages.map((g, i) => <option key={g} value={i}>{g}</option>)}
          </select>
        </label>
        <label>Floor
          <select value={level} onChange={e => setLevel(Number(e.target.value))}>
            {levels.map((l, i) => <option key={l} value={i}>{l}</option>)}
          </select>
        </label>
      </div>
      <output>{garages[garage]} · {levels[level]} · {8 - taken.length} of 8 open</output>
      <div className="stalls">
        {Array.from({ length: 8 }, (_, i) => i + 1).map(stall => (
          <button key={stall} type="button" data-taken={taken.includes(stall)} onClick={() => toggle(stall)}>
            <strong>{stall}</strong> {taken.includes(stall) ? "Taken" : "Open"}
          </button>
        ))}
      </div>
      <button type="button" className="button-outline" onClick={() => setLots(initial)}>Reset all levels</button>
    </section>
  );
}
