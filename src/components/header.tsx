import Link from "next/link";
import { User } from "lucide-react";
import { Button } from "./ui/button";
import CartWidget from "./cart-widget";

export default function Header() {
  return (
    <header className="bg-card/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
        <div className="flex items-center">
          <Link href="/" className="text-3xl font-bold font-headline text-primary">
            ShopZenith
          </Link>
        </div>
        
        <nav className="hidden md:flex items-center space-x-6 text-lg">
          {/* Future navigation links can go here */}
        </nav>

        <div className="flex items-center justify-end space-x-4">
          <Link href="/login" passHref>
            <Button variant="ghost" size="icon">
              <User className="h-6 w-6" />
            </Button>
          </Link>
          <CartWidget />
        </div>
      </div>
    </header>
  );
}
