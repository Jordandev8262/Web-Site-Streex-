import { getTransactions } from "@/lib/admin-data";
import { Notice, PageHeader, StatCard, formatMoney } from "@/components/admin/ui";
import FinanceManager from "./FinanceManager";

// Données lues à chaque requête : on autorise le blocage à la navigation.
export const instant = false;

export default async function FinancePage() {
  const result = await getTransactions();
  const items = result.data || [];
  const today = new Date().toLocaleDateString("en-CA"); // AAAA-MM-JJ

  const income = items
    .filter((tx) => tx.type === "in")
    .reduce((sum, tx) => sum + Number(tx.amount), 0);
  const expense = items
    .filter((tx) => tx.type === "out")
    .reduce((sum, tx) => sum + Number(tx.amount), 0);
  const balance = income - expense;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Trésorerie"
        title="Financement"
        description="Entrées et sorties d'argent de l'activité."
      />

      {result.error ? <Notice tone="error">Erreur de lecture : {result.error}</Notice> : null}

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Entrées" value={formatMoney(income)} hint="Total des encaissements" />
        <StatCard label="Sorties" value={formatMoney(expense)} hint="Total des décaissements" />
        <StatCard
          label="Solde"
          value={formatMoney(balance)}
          hint={balance >= 0 ? "Trésorerie positive" : "Trésorerie négative"}
        />
      </div>

      <FinanceManager
        transactions={items}
        configured={result.configured}
        today={today}
      />
    </div>
  );
}
