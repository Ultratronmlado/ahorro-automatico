export function SavingsCard() {
  return (
    <div className="bg-slate-900 p-6 rounded-2xl shadow-xl flex flex-col gap-3">
      <h2 className="text-xl font-semibold">Ahorro acumulado</h2>

      <p className="text-4xl font-bold text-emerald-400">$4,250</p>

      <p className="text-slate-400">
        Este mes has ahorrado un 12% más que el mes pasado.
      </p>
    </div>
  );
}
