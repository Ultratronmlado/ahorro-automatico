"use client";

import { useEffect, useState } from "react";

interface CircularProgressProps {
  value: number; // porcentaje (0–100)
  size?: number; // tamaño opcional
}

export function CircularProgress({ value, size = 140 }: CircularProgressProps) {
  const [progress, setProgress] = useState(0);

  // Animación: de 0 → value
  useEffect(() => {
    const timeout = setTimeout(() => {
      setProgress(value);
    }, 100);

    return () => clearTimeout(timeout);
  }, [value]);

  const radius = size / 2 - 10;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size}>
        {/* Círculo de fondo */}
        <circle
          stroke="#1e293b"
          fill="transparent"
          strokeWidth="10"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />

        {/* Círculo animado */}
        <circle
          stroke="#10b981"
          fill="transparent"
          strokeWidth="10"
          strokeLinecap="round"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset 1.2s ease-out",
          }}
        />
      </svg>

      {/* Texto en el centro */}
     <span className="absolute text-2xl font-bold">
  {Math.round(progress)}%
</span>
    </div>
  );
}
