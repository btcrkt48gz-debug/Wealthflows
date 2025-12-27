import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

interface ProviderCardProps {
  name: string;
  slug: string;
  color: string; // Tailwind class like 'bg-blue-500'
  icon: React.ReactNode;
  customLink?: string;
}

export function ProviderCard({ name, slug, color, icon, customLink }: ProviderCardProps) {
  const href = customLink || `/dashboard/${slug}`;
  return (
    <Link href={href} className="block h-full group">
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="
          h-full relative overflow-hidden rounded-2xl p-5 
          bg-white border border-slate-100 shadow-md shadow-slate-200/40 
          transition-all duration-300 hover:shadow-lg hover:border-slate-200
          flex flex-col justify-between
        "
      >
        {/* Abstract Background Decoration */}
        <div className={`absolute -right-10 -top-10 w-32 h-32 rounded-full opacity-10 ${color} blur-2xl group-hover:opacity-20 transition-opacity`} />

        <div className="relative z-10">
          <div className={`w-12 h-12 rounded-xl ${color} bg-opacity-10 flex items-center justify-center mb-4`}>
            {icon}
          </div>
          
          <h3 className="text-lg font-medium text-slate-900 mb-1">{name}</h3>
          <p className="text-slate-500 text-xs font-light">
            Manage your {name} earnings securely.
          </p>
        </div>

        <div className="relative z-10 mt-4 flex items-center text-xs font-medium text-slate-900 group-hover:text-primary transition-colors">
          View Dashboard
          <ArrowRight className="w-3 h-3 ml-1 transform group-hover:translate-x-1 transition-transform" />
        </div>
      </motion.div>
    </Link>
  );
}
