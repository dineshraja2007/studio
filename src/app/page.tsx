import { products } from "@/lib/products";
import ProductCard from "@/components/product-card";

export default function Home() {
  return (
    <div>
      <h1 className="text-4xl font-headline font-bold text-center mb-12">Our Collection</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
