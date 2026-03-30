import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { mockOrders } from "@/data/foodData";
import { motion } from "framer-motion";
import { Package, Truck, CheckCircle2 } from "lucide-react";

const statusConfig = {
  Preparing: { icon: Package, color: "text-warm", bg: "bg-secondary" },
  "Out for Delivery": { icon: Truck, color: "text-primary", bg: "bg-secondary" },
  Delivered: { icon: CheckCircle2, color: "text-accent", bg: "bg-accent/10" },
};

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-display font-bold text-foreground mb-8">
          Your Orders
        </h1>

        <div className="space-y-5">
          {mockOrders.map((order, i) => {
            const config = statusConfig[order.status];
            const Icon = config.icon;
            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl shadow-card p-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <h3 className="font-semibold text-card-foreground">
                      {order.id}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {order.date} • {order.deliveryAddress}
                    </p>
                  </div>
                  <div
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium ${config.bg} ${config.color}`}
                  >
                    <Icon className="w-4 h-4" />
                    {order.status}
                  </div>
                </div>

                <div className="space-y-2">
                  {order.items.map((item, j) => (
                    <div
                      key={j}
                      className="flex justify-between text-sm text-muted-foreground"
                    >
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span>₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 pt-3 border-t border-border flex justify-between font-semibold text-card-foreground">
                  <span>Total</span>
                  <span>₹{order.total}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
