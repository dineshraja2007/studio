import { products } from '@/lib/products';
import type { Product } from '@/lib/types';

// This is a mock AI function that simulates analyzing browsing history and purchase patterns.
// In a real-world scenario, this would be a call to a sophisticated recommendation engine.
export async function getRecommendedProducts(currentProductId: string): Promise<Product[]> {
  // Simple mock logic: return 3 other products, not including the current one,
  // sorted to simulate a recommendation algorithm.
  await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
  
  return products
    .filter(p => p.id !== currentProductId)
    .sort(() => 0.5 - Math.random()) // Randomize for mock purposes
    .slice(0, 3);
}
