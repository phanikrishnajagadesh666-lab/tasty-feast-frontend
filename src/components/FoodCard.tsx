import { Star, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { FoodItem } from "@/data/foodData";
import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";

interface FoodCardProps {
  item: FoodItem;
  index?: number;
}

export default function FoodCard({ item, index = 0 }: FoodCardProps) {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group bg-card rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden"
    >
      <Link to={`/food/${item.id}`} className="block relative">
        <div className="relative overflow-hidden aspect-[4/3]">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            width={640}
            height={512}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {item.isSpecialOffer && item.discount && (
            <span className="absolute top-3 left-3 px-2.5 py-1 bg-accent text-accent-foreground text-xs font-bold rounded-lg">
              {item.discount}% OFF
            </span>
          )}
        </div>
      </Link>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/food/${item.id}`}>
            <h3 className="font-display font-semibold text-card-foreground group-hover:text-primary transition-colors">
              {item.name}
            </h3>
          </Link>
          <div className="flex items-center gap-1 shrink-0 px-2 py-0.5 rounded-md bg-accent/10 text-accent">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="text-xs font-semibold">{item.rating}</span>
          </div>
        </div>

        <p className="text-muted-foreground text-sm mt-1 line-clamp-1">
          {item.shortDescription}
        </p>

        <span className="inline-block text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-md mt-2">
          {item.category}
        </span>

        <div className="flex items-center justify-between mt-3">
          <span className="font-bold text-card-foreground text-lg">
            ₹{item.price}
          </span>
          <button
            onClick={() => addToCart(item)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}
