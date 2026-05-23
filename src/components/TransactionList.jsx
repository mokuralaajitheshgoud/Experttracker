import { motion, AnimatePresence } from "framer-motion";
import { Edit2, Trash2, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import { cn } from "../utils/utils";

export function TransactionItem({ transaction, onEdit, onDelete }) {
  const isIncome = transaction.type === "income";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="group p-4 rounded-2xl bg-card border hover:border-primary/50 transition-all flex items-center justify-between gap-4"
    >
      <div className="flex items-center gap-4">
        <div className={cn(
          "p-3 rounded-xl",
          isIncome ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
        )}>
          {isIncome ? <ArrowUpRight size={20} /> : <ArrowDownLeft size={20} />}
        </div>
        <div>
          <h4 className="font-semibold text-foreground">{transaction.title}</h4>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-muted-foreground px-2 py-0.5 rounded-full bg-muted uppercase tracking-wider">
              {transaction.category}
            </span>
            <span className="text-xs text-muted-foreground">
              {new Date(transaction.date).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span className={cn(
          "font-bold text-lg",
          isIncome ? "text-emerald-500" : "text-rose-500"
        )}>
          {isIncome ? "+" : "-"}${Math.abs(transaction.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </span>
        
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(transaction)}
            className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors"
          >
            <Edit2 size={16} />
          </button>
          <button
            onClick={() => onDelete(transaction.id)}
            className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-rose-500 transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function TransactionList({ transactions, onEdit, onDelete }) {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No transactions found. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <AnimatePresence mode="popLayout">
        {transactions.map((t) => (
          <TransactionItem
            key={t.id}
            transaction={t}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
