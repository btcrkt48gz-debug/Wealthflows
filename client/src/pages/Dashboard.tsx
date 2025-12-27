import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { 
  ArrowLeft, 
  Wallet, 
  TrendingUp, 
  ArrowDownLeft, 
  ArrowUpRight,
  Bell,
  Settings,
  MoreHorizontal
} from "lucide-react";
import { useTransactions, useTransactionStats } from "@/hooks/use-transactions";
import { StatsCard } from "@/components/StatsCard";
import { TransactionRow } from "@/components/TransactionRow";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { generateChartData } from "@/utils/earnings";

export default function Dashboard() {
  const { provider } = useParams<{ provider: string }>();
  const capitalizedProvider = provider ? provider.charAt(0).toUpperCase() + provider.slice(1) : '';
  const [chartData] = useState(() => generateChartData());

  const { data: transactions, isLoading: isTransactionsLoading } = useTransactions(provider);
  const { data: stats, isLoading: isStatsLoading } = useTransactionStats(provider);

  // Theme colors based on provider
  const getThemeColor = () => {
    switch(provider) {
      case 'cashapp': return 'text-green-600';
      case 'paypal': return 'text-blue-600';
      case 'venmo': return 'text-sky-500';
      case 'zelle': return 'text-purple-600';
      default: return 'text-primary';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      
      {/* --- Sidebar (Hidden on mobile) --- */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 h-screen sticky top-0 p-6">
        <Link href="/" className="flex items-center gap-2 mb-12">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <TrendingUp className="text-white w-5 h-5" />
          </div>
          <span className="font-display font-bold text-xl text-slate-900">WealthFlow</span>
        </Link>

        <nav className="space-y-2 flex-1">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-colors">
            <ArrowLeft size={20} />
            <span className="font-medium">Back to Home</span>
          </Link>
          <div className="flex items-center gap-3 px-4 py-3 bg-primary/5 text-primary rounded-xl font-medium">
            <Wallet size={20} />
            <span>{capitalizedProvider}</span>
          </div>
          <div className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer">
            <Settings size={20} />
            <span>Settings</span>
          </div>
        </nav>

        <div className="bg-slate-900 text-white p-4 rounded-2xl mt-auto">
          <p className="text-sm font-medium mb-1">Need Help?</p>
          <p className="text-xs text-slate-400 mb-3">Contact our 24/7 support team for assistance.</p>
          <button className="w-full py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-semibold transition-colors">
            Contact Support
          </button>
        </div>
      </aside>

      {/* --- Main Content --- */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between mb-8">
          <Link href="/" className="p-2 bg-white rounded-lg border border-slate-200">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </Link>
          <span className="font-display font-bold text-lg text-slate-900">{capitalizedProvider} Dashboard</span>
          <div className="w-9"></div> {/* Spacer for alignment */}
        </div>

        {/* Top Header */}
        <header className="hidden md:flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900">Dashboard</h1>
            <p className="text-slate-500">Welcome back! Here's your financial overview.</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2.5 bg-white border border-slate-200 rounded-full text-slate-600 hover:bg-slate-50 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-10 w-10 bg-slate-200 rounded-full border-2 border-white shadow-sm overflow-hidden">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {isStatsLoading ? (
            <>
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-32 bg-white rounded-2xl animate-pulse shadow-sm"></div>
              ))}
            </>
          ) : stats ? (
            <>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <StatsCard 
                  title="Total Balance" 
                  value={`$${Number(stats.totalBalance).toLocaleString()}`} 
                  trend="12.5%" 
                  trendUp={true}
                  icon={<Wallet className="w-6 h-6" />} 
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <StatsCard 
                  title="Total Income" 
                  value={`$${Number(stats.incoming).toLocaleString()}`} 
                  trend="8.2%" 
                  trendUp={true}
                  icon={<ArrowDownLeft className="w-6 h-6" />} 
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <StatsCard 
                  title="Total Expenses" 
                  value={`$${Number(stats.outgoing).toLocaleString()}`} 
                  trend="2.4%" 
                  trendUp={false}
                  icon={<ArrowUpRight className="w-6 h-6" />} 
                />
              </motion.div>
            </>
          ) : null}
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Chart Section */}
          <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-xl text-slate-900">Analytics</h3>
              <select className="bg-slate-50 border-none text-sm font-medium text-slate-600 rounded-lg py-2 px-3 outline-none cursor-pointer hover:bg-slate-100 transition-colors">
                <option>This Week</option>
                <option>Last Week</option>
                <option>This Month</option>
              </select>
            </div>
            
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 12 }} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                    tickFormatter={(value) => `$${value}`}
                  />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="amount" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Transactions List */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col h-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-xl text-slate-900">Transactions</h3>
              <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                <MoreHorizontal size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
              {isTransactionsLoading ? (
                <div className="flex justify-center items-center h-40 text-slate-400">Loading...</div>
              ) : transactions && transactions.length > 0 ? (
                transactions.map((tx) => (
                  <TransactionRow key={tx.id} transaction={{...tx, completionPercentage: tx.completionPercentage} as any} />
                ))
              ) : (
                <div className="flex flex-col items-center justify-center h-40 text-slate-400">
                  <p>No transactions found</p>
                </div>
              )}
            </div>

            <button className="w-full mt-6 py-3 border border-slate-200 rounded-xl text-slate-600 font-semibold hover:bg-slate-50 transition-colors text-sm">
              View All History
            </button>
          </div>

        </div>
      </main>
    </div>
  );
}
