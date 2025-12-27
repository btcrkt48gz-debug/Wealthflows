import { ReactNode } from "react";

interface StatsCardProps {
  title: string;
  value: string;
  trend?: string;
  trendUp?: boolean;
  icon: ReactNode;
  delay?: number;
}

export function StatsCard({ title, value, trend, trendUp, icon }: StatsCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-slate-500 font-medium text-sm">{title}</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
        </div>
        <div className="p-3 bg-slate-50 rounded-xl text-primary">
          {icon}
        </div>
      </div>
      
      {trend && (
        <div className="flex items-center text-sm">
          <span className={`font-semibold ${trendUp ? 'text-green-600' : 'text-red-500'} flex items-center`}>
            {trendUp ? '↑' : '↓'} {trend}
          </span>
          <span className="text-slate-400 ml-2">vs last month</span>
        </div>
      )}
    </div>
  );
}
