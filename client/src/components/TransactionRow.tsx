import { ArrowUpRight, ArrowDownLeft } from "lucide-react";
import { format } from "date-fns";

export interface Transaction {
  id?: string;
  name: string;
  country: string;
  date: string;
  amount: string;
  verification: string;
  status: string;
  statusType: "completed" | "pending";
  appType: "cashapp" | "paypal" | "zelle" | "venmo";
  completionPercentage?: string;
}

export function TransactionRow({ transaction }: { transaction: Transaction }) {
  const isPending = transaction.statusType === "pending";
  
  return (
    <div className="group flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0">
      <div className="flex items-center gap-4">
        <div className={`
          w-10 h-10 rounded-full flex items-center justify-center
          ${!isPending ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}
        `}>
          {!isPending ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
        </div>
        
        <div>
          <h4 className="font-semibold text-slate-900 text-sm md:text-base">
            {transaction.name}
          </h4>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-slate-500">
              {transaction.date ? format(new Date(parseInt(transaction.date)), 'MMM dd, yyyy • h:mm a') : 'Just now'}
            </span>
            <span className="text-xs px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full font-medium">
              {transaction.completionPercentage || "0%"} Complete
            </span>
          </div>
        </div>
      </div>

      <div className="text-right">
        <span className="block font-bold text-slate-900">
          ${transaction.amount}
        </span>
        <span className={`text-xs capitalize font-medium ${isPending ? 'text-red-600' : 'text-green-600'}`}>
          {transaction.status}
        </span>
      </div>
    </div>
  );
}
