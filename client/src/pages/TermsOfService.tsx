import { motion } from "framer-motion";
import { TrendingUp, ChevronLeft, Scale, AlertTriangle, FileText } from "lucide-react";
import { Link } from "wouter";

export default function TermsOfService() {
  return (
    <div className="bg-white min-h-screen font-body text-slate-900">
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

      <div className="max-w-3xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-display font-bold mb-8">Terms of Service</h1>
          <p className="text-slate-500 text-sm mb-12 italic">Last Updated: August 21, 2024</p>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">1. Eligibility</h2>
            <p className="text-slate-600 font-light leading-relaxed mb-4">
              By using WealthFlow, you represent that you are at least 18 years of age and have the legal capacity to enter into a binding agreement. Our services are not available where prohibited by law.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">2. Transaction Finality</h2>
            <p className="text-slate-600 font-light leading-relaxed mb-4">
              Due to the speed of our payout system, once a transaction is initiated and verified, it cannot be reversed. Users are responsible for ensuring the accuracy of their payment destination details.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">3. Risk Disclosure</h2>
            <p className="text-slate-600 font-light leading-relaxed mb-4">
              Users acknowledge that all financial activities involve risk. WealthFlow provides the platform for distribution but does not guarantee specific individual outcomes beyond the verified payout values.
            </p>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
