"use client";

import { useEffect, useState } from "react";

export function useDailyProgress() {
  const [progress, setProgress] = useState(0);

  // Cargar progreso guardado
  useEffect(() => {
    const saved = localStorage.getItem("daily-progress");
    if (saved) setProgress(Number(saved));
  }, []);

  // Guardar progreso cuando cambie
  useEffect(() => {
    localStorage.setItem("daily-progress", String(progress));
  }, [progress]);

  return { progress, setProgress };
}
