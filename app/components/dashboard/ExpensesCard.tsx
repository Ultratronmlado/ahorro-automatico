export function ExpensesCard() {
  return (
    <div className="bg-slate-900 p-6 rounded-2xl shadow-xl flex flex-col gap-3">
      <h2 className="text-xl font-semibold">Gastos del mes</h2>

      <p className="text-4xl font-bold text-red-400">$1,980</p>

      <p className="text-slate-400">
        Has gastado un 8% menos que el mes pasado. Buen control.
      </p>
    </div>
  );
}
