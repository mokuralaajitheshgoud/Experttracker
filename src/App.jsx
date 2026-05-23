import { useState, useMemo } from "react";
import { Wallet, TrendingUp, TrendingDown, LayoutDashboard, ListFilter, PieChart as PieIcon, Plus, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import StatCard from "./components/StatCard";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Analytics from "./components/Analytics";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { cn } from "./utils/utils";

export default function App() {
  const [transactions, setTransactions] = useLocalStorage("transactions", []);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const stats = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);
    const balance = income + expense;

    return { income, expense: Math.abs(expense), balance };
  }, [transactions]);

  const handleAddTransaction = (data) => {
    if (editingTransaction) {
      setTransactions(transactions.map((t) => (t.id === data.id ? data : t)));
      setEditingTransaction(null);
    } else {
      setTransactions([data, ...transactions]);
    }
    setIsFormOpen(false);
  };

  const handleDeleteTransaction = (id) => {
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      setTransactions(transactions.filter((t) => t.id !== id));
    }
  };

  const handleEditClick = (transaction) => {
    setEditingTransaction(transaction);
    setIsFormOpen(true);
  };

  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <Navbar />

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-4 mb-8 border-b pb-4 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap",
              activeTab === "dashboard" ? "bg-primary text-primary-foreground" : "hover:bg-muted"
            )}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab("transactions")}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap",
              activeTab === "transactions" ? "bg-primary text-primary-foreground" : "hover:bg-muted"
            )}
          >
            <ListFilter size={18} />
            Transactions
          </button>
          <button
            onClick={() => setActiveTab("analytics")}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap",
              activeTab === "analytics" ? "bg-primary text-primary-foreground" : "hover:bg-muted"
            )}
          >
            <PieIcon size={18} />
            Analytics
          </button>
        </div>

        {activeTab === "dashboard" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard
                title="Total Balance"
                amount={stats.balance}
                icon={Wallet}
                className="md:col-span-1"
              />
              <StatCard
                title="Total Income"
                amount={stats.income}
                icon={TrendingUp}
                className="text-emerald-500"
              />
              <StatCard
                title="Total Expenses"
                amount={stats.expense}
                icon={TrendingDown}
                className="text-rose-500"
              />
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold">Recent Transactions</h2>
                  <button
                    onClick={() => setActiveTab("transactions")}
                    className="text-sm text-primary hover:underline font-medium"
                  >
                    View All
                  </button>
                </div>
                <TransactionList
                  transactions={transactions.slice(0, 5)}
                  onEdit={handleEditClick}
                  onDelete={handleDeleteTransaction}
                />
              </div>

              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10">
                  <h3 className="text-lg font-bold mb-4">Quick Add</h3>
                  <TransactionForm onSubmit={handleAddTransaction} />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "transactions" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">All Transactions</h2>
              <button
                onClick={() => {
                  setEditingTransaction(null);
                  setIsFormOpen(true);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:opacity-90"
              >
                <Plus size={18} />
                Add Transaction
              </button>
            </div>
            <TransactionList
              transactions={transactions}
              onEdit={handleEditClick}
              onDelete={handleDeleteTransaction}
            />
          </div>
        )}

        {activeTab === "analytics" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold mb-8">Financial Analytics</h2>
            {transactions.length > 0 ? (
              <Analytics transactions={transactions} />
            ) : (
              <div className="text-center py-20 bg-muted/50 rounded-3xl">
                <p className="text-muted-foreground">Add some transactions to see analytics!</p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Edit Modal */}
      <AnimatePresence>
        {isFormOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFormOpen(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md p-8 rounded-3xl bg-card border shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">
                  {editingTransaction ? "Edit Transaction" : "New Transaction"}
                </h3>
                <button
                  onClick={() => setIsFormOpen(false)}
                  className="p-2 rounded-full hover:bg-muted transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <TransactionForm
                initialData={editingTransaction}
                onSubmit={handleAddTransaction}
                onCancel={() => setIsFormOpen(false)}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
