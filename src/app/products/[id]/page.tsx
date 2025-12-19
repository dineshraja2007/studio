import { products } from "@/lib/products";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import AddToCartForm from "@/components/add-to-cart-form";
import RecommendedProducts from "@/components/recommended-products";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);
  
  if (!product) {
    notFound();
  }

  const imagePlaceholder = PlaceHolderImages.find(img => img.id === product.imageId);
  const imageUrl = imagePlaceholder?.imageUrl || "https://picsum.photos/seed/placeholder/600/800";

  return (
    <div className="space-y-20">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="bg-card border rounded-lg p-4">
          <Image
            src={imageUrl}
            alt={product.name}
            width={600}
            height={800}
            className="w-full h-auto object-cover rounded-md aspect-[3/4]"
            data-ai-hint={product.imageHint}
          />
        </div>

        <div className="space-y-6">
          <h1 className="text-4xl lg:text-5xl font-bold font-headline">{product.name}</h1>
          <p className="text-3xl text-primary font-medium">
            ${product.price.toFixed(2)}
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {product.description}
          </p>
          <AddToCartForm product={product} />
        </div>
      </div>
      <Suspense fallback={<RecommendedProducts.Skeleton />}>
        <RecommendedProducts productId={product.id} />
      </Suspense>
    </div>
  );
}
