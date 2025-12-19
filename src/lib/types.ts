export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageId: string;
  imageHint: string;
}

export interface CartItem extends Product {
  quantity: number;
  imageUrl: string;
}
