import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Save } from "lucide-react";
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from "../data/categories";
import { cn } from "../utils/utils";

export default function TransactionForm({ onSubmit, initialData, onCancel }) {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: "",
    date: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        amount: Math.abs(initialData.amount).toString(),
      });
    }
  }, [initialData]);

  const categories = formData.type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.amount || !formData.category || !formData.date) return;

    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount <= 0) return;

    onSubmit({
      ...formData,
      id: initialData?.id || Date.now(),
      amount: formData.type === "expense" ? -amount : amount,
    });

    if (!initialData) {
      setFormData({
        title: "",
        amount: "",
        type: "expense",
        category: "",
        date: new Date().toISOString().split("T")[0],
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex gap-2 p-1 bg-muted rounded-lg">
        <button
          type="button"
          onClick={() => setFormData({ ...formData, type: "expense", category: "" })}
          className={cn(
            "flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all",
            formData.type === "expense" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
          )}
        >
          Expense
        </button>
        <button
          type="button"
          onClick={() => setFormData({ ...formData, type: "income", category: "" })}
          className={cn(
            "flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all",
            formData.type === "income" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
          )}
        >
          Income
        </button>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Title</label>
        <input
          type="text"
          required
          placeholder="Rent, Groceries, Salary..."
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="w-full p-2.5 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Amount</label>
          <input
            type="number"
            step="0.01"
            required
            min="0.01"
            placeholder="0.00"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            className="w-full p-2.5 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Date</label>
          <input
            type="date"
            required
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full p-2.5 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Category</label>
        <select
          required
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          className="w-full p-2.5 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all"
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-3 pt-2">
        {!initialData && (
          <button
            type="button"
            onClick={() => setFormData({
              title: "",
              amount: "",
              type: "expense",
              category: "",
              date: new Date().toISOString().split("T")[0],
            })}
            className="flex-1 py-2.5 px-4 rounded-xl border font-medium hover:bg-muted transition-all"
          >
            Reset
          </button>
        )}
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-2.5 px-4 rounded-xl border font-medium hover:bg-muted transition-all"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="flex-[2] py-2.5 px-4 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-all flex items-center justify-center gap-2"
        >
          {initialData ? <Save size={18} /> : <Plus size={18} />}
          {initialData ? "Update" : "Add Transaction"}
        </button>
      </div>
    </form>
  );
}
