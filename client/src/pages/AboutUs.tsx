import { motion } from "framer-motion";
import { TrendingUp, ShieldCheck, Mail, Globe, Clock, ChevronLeft } from "lucide-react";
import { Link } from "wouter";

export default function AboutUs() {
  return (
    <div className="bg-white min-h-screen font-body">
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 h-20 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <TrendingUp className="text-white w-5 h-5" />
            </div>
            <span className="font-display font-medium text-lg text-slate-900">WealthFlow</span>
          </Link>
          <Link href="/" className="text-slate-500 hover:text-slate-900 font-medium text-sm flex items-center gap-1 transition-colors">
            <ChevronLeft size={16} /> Back
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl font-display font-bold text-slate-900 mb-8">About WealthFlow</h1>
          <p className="text-xl text-slate-600 font-light leading-relaxed mb-12">
            WealthFlow was founded with a single mission: to democratize access to rapid capital growth. We provide the infrastructure and security needed for individuals to participate in high-velocity financial opportunities that were previously reserved for institutional players.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-20">
            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
              <ShieldCheck className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">Our Values</h3>
              <p className="text-slate-600 font-light">Transparency, speed, and uncompromising security are at the core of everything we build.</p>
            </div>
            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
              <Globe className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">Global Impact</h3>
              <p className="text-slate-600 font-light">Operating in over 40 countries, we've processed billions in transactions for our members.</p>
            </div>
          </div>

          <h2 className="text-3xl font-display font-bold text-slate-900 mb-6">The WealthFlow Advantage</h2>
          <p className="text-slate-600 font-light leading-relaxed mb-6">
            Unlike traditional financial institutions that take days to process settlements, WealthFlow leverages proprietary routing technology to ensure your earnings are delivered in minutes. We believe that money should work as fast as you do.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
