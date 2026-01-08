"use client";

import { ProgressCard } from "../components/dashboard/ProgressCard";
import { SavingsCard } from "../components/dashboard/SavingsCard";
import { ExpensesCard } from "../components/dashboard/ExpensesCard";

export default function DashboardPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <ProgressCard />
      <SavingsCard />
      <ExpensesCard />
    </div>
  );
}
