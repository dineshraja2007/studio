import { getRecommendedProducts } from "@/ai/flows/recommendations";
import ProductCard from "./product-card";
import { Skeleton } from "./ui/skeleton";

interface RecommendedProductsProps {
  productId: string;
}

async function RecommendedProducts({ productId }: RecommendedProductsProps) {
  const recommended = await getRecommendedProducts(productId);

  return (
    <div>
      <h2 className="text-3xl font-headline font-bold text-center mb-10">You Might Also Like</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {recommended.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

RecommendedProducts.Skeleton = function RecommendedProductsSkeleton() {
  return (
    <div>
      <h2 className="text-3xl font-headline font-bold text-center mb-10">You Might Also Like</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-[400px] w-full" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-6 w-1/4" />
          </div>
        ))}
      </div>
    </div>
  );
}


export default RecommendedProducts;
