import { motion } from "framer-motion";
import { cn } from "../utils/utils";

export default function StatCard({ title, amount, icon: Icon, trend, className }) {
  const isNegative = amount < 0;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "p-6 rounded-2xl bg-card border shadow-sm flex items-center justify-between",
        className
      )}
    >
      <div>
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <h3 className="text-2xl font-bold mt-1">
          {amount < 0 ? "-" : ""}${Math.abs(amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </h3>
        {trend && (
          <p className={cn("text-xs mt-2 font-medium", trend > 0 ? "text-emerald-500" : "text-rose-500")}>
            {trend > 0 ? "+" : ""}{trend}% from last month
          </p>
        )}
      </div>
      <div className={cn("p-3 rounded-xl bg-primary/10 text-primary")}>
        <Icon size={24} />
      </div>
    </motion.div>
  );
}
