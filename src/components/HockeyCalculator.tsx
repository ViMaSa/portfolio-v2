"use client";

import { useState } from "react";

function Goalie({ name, shots, goals }: { name: string; shots: number; goals: number }) {
  const [attempts, setAttempts] = useState(String(shots));
  const [allowed, setAllowed] = useState(String(goals));
  const count = Number(attempts);
  const conceded = Number(allowed);
  const valid = /^\d+$/.test(attempts) && /^\d+$/.test(allowed) &&
    Number.isSafeInteger(count) && count > 0 && conceded <= count;

  return (
    <fieldset>
      <legend>{name}</legend>
      <div className="lab-controls">
        <label>Shots on goal<input inputMode="numeric" value={attempts} onChange={e => setAttempts(e.target.value)} /></label>
        <label>Goals allowed<input inputMode="numeric" value={allowed} onChange={e => setAllowed(e.target.value)} /></label>
      </div>
      <output>{valid
        ? `${count - conceded} saves · ${((count - conceded) / count * 100).toFixed(1)}% saved`
        : "Use whole numbers, at least one shot, and no more goals than shots."}</output>
    </fieldset>
  );
}

export default function HockeyCalculator() {
  const [revision, reset] = useState(0);
  return (
    <section className="lab">
      <h2>Compare save percentages</h2>
      <p>Save percentage is saves divided by shots on goal. Change either stat line to compare the two performances.</p>
      <div key={revision}>
        <Goalie name="Home goalie" shots={32} goals={2} />
        <Goalie name="Away goalie" shots={24} goals={2} />
      </div>
      <button type="button" className="button-outline" onClick={() => reset(n => n + 1)}>Reset examples</button>
    </section>
  );
}
