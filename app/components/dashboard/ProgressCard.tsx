"use client";

import { CircularProgress } from "./CircularProgress";
import { useDailyProgress } from "../../hooks/useDailyProgress";

export function ProgressCard() {
  const { progress, setProgress } = useDailyProgress();

  return (
    <div className="bg-slate-900 p-6 rounded-2xl shadow-xl flex flex-col items-center justify-center gap-4">
      <CircularProgress value={progress} />

      <h2 className="text-xl font-semibold">Progreso del día</h2>
      <p className="text-slate-400 text-center">
        Llevas completado el {progress}% de tu meta diaria.
      </p>

      {/* Control para actualizar tu progreso */}
      <input
        type="range"
        min="0"
        max="100"
        value={progress}
        onChange={(e) => setProgress(Number(e.target.value))}
        className="w-full mt-4"
      />
    </div>
  );
}
