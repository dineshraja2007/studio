"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/context/cart-context";
import type { Product } from "@/lib/types";
import { Minus, Plus, ShoppingCart } from "lucide-react";

interface AddToCartFormProps {
  product: Product;
}

export default function AddToCartForm({ product }: AddToCartFormProps) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleQuantityChange = (amount: number) => {
    setQuantity((prev) => Math.max(1, prev + amount));
  };

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart(product, quantity);
    setTimeout(() => {
      setIsAdding(false);
    }, 1000);
  };

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center border rounded-md">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => handleQuantityChange(-1)}
          className="rounded-r-none"
        >
          <Minus className="h-4 w-4" />
        </Button>
        <Input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
          className="w-16 text-center border-x-1 border-y-0 focus-visible:ring-0 rounded-none"
        />
        <Button
          variant="ghost"
          size="icon"
          onClick={() => handleQuantityChange(1)}
          className="rounded-l-none"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <Button 
        size="lg" 
        onClick={handleAddToCart} 
        className="flex-grow bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300"
        disabled={isAdding}
      >
        <ShoppingCart className={`mr-2 h-5 w-5 transition-transform duration-300 ${isAdding ? 'rotate-12' : ''}`} />
        {isAdding ? "Added!" : "Add to Cart"}
      </Button>
    </div>
  );
}
