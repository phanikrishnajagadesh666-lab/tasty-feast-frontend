import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { User, MapPin, CreditCard, Mail, Phone, Edit2 } from "lucide-react";
import { motion } from "framer-motion";

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <h1 className="text-3xl font-display font-bold text-foreground mb-8">
          My Profile
        </h1>

        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl shadow-card p-6 mb-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-hero-gradient flex items-center justify-center text-primary-foreground text-2xl font-display font-bold">
              R
            </div>
            <div className="flex-1">
              <h2 className="font-display text-xl font-bold text-card-foreground">
                Rahul Sharma
              </h2>
              <p className="text-sm text-muted-foreground">Food enthusiast since 2024</p>
            </div>
            <button className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground">
              <Edit2 className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Mail className="w-4 h-4 text-primary" />
              rahul.sharma@email.com
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Phone className="w-4 h-4 text-primary" />
              +91 98765 43210
            </div>
          </div>
        </motion.div>

        {/* Saved Locations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-2xl shadow-card p-6 mb-6"
        >
          <h3 className="font-display text-lg font-bold text-card-foreground mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" /> Saved Locations
          </h3>
          <div className="space-y-3">
            {[
              { label: "Home", address: "123 MG Road, Koramangala, Bangalore 560034" },
              { label: "Work", address: "456 Whitefield Main Road, ITPL, Bangalore 560066" },
            ].map((loc) => (
              <div
                key={loc.label}
                className="flex items-start gap-3 p-3 rounded-xl bg-background border border-border"
              >
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <span className="text-sm font-medium text-foreground">{loc.label}</span>
                  <p className="text-xs text-muted-foreground mt-0.5">{loc.address}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Payment Methods */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-2xl shadow-card p-6"
        >
          <h3 className="font-display text-lg font-bold text-card-foreground mb-4 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-primary" /> Payment Methods
          </h3>
          <div className="space-y-3">
            {[
              { type: "Visa", last4: "4242", expiry: "12/28" },
              { type: "UPI", last4: "rahul@upi", expiry: "" },
            ].map((card, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-xl bg-background border border-border"
              >
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                  <CreditCard className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1">
                  <span className="text-sm font-medium text-foreground">
                    {card.type} {card.last4.startsWith("rahul") ? "" : `•••• ${card.last4}`}
                  </span>
                  {card.expiry && (
                    <p className="text-xs text-muted-foreground">Expires {card.expiry}</p>
                  )}
                  {!card.expiry && (
                    <p className="text-xs text-muted-foreground">{card.last4}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
