import { motion } from "framer-motion";
import { TrendingUp, ChevronLeft, ShieldAlert, Lock, Eye } from "lucide-react";
import { Link } from "wouter";

export default function PrivacyPolicy() {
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
          <h1 className="text-4xl font-display font-bold mb-8">Privacy Policy</h1>
          <p className="text-slate-500 text-sm mb-12 italic">Last Updated: October 14, 2024</p>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">1. Data Encryption</h2>
            <p className="text-slate-600 font-light leading-relaxed mb-4">
              WealthFlow employs military-grade AES-256 encryption for all data at rest and TLS 1.3 for data in transit. Your transaction details are never stored in plain text and are inaccessible to unauthorized personnel.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">2. Information Collection</h2>
            <p className="text-slate-600 font-light leading-relaxed mb-4">
              We collect only the essential information required to process your payouts through your chosen providers (CashApp, PayPal, etc.). We do not sell your personal data to third-party marketing firms.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">3. Security Audits</h2>
            <p className="text-slate-600 font-light leading-relaxed mb-4">
              Our platform undergoes monthly security audits conducted by independent cybersecurity firms to ensure the integrity of our payout infrastructure.
            </p>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
