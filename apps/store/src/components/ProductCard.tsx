import { Card, Button, Badge, QuantitySelector } from '@rappi-ds/ui';
import { useState } from 'react';
import type { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
}

const StarIcon = ({ filled }: { filled: boolean }) => (
  <svg
    className={`w-4 h-4 ${filled ? 'text-warning-500' : 'text-neutral-300'}`}
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const Rating = ({ rating, reviews }: { rating: number; reviews: number }) => (
  <div className="flex items-center gap-1">
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <StarIcon key={star} filled={star <= Math.round(rating)} />
      ))}
    </div>
    <span className="text-sm text-neutral-500">({reviews})</span>
  </div>
);

export const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const [quantity, setQuantity] = useState(1);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Card variant="elevated" className="overflow-hidden group hover:shadow-xl transition-shadow duration-300">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.badge && (
          <div className="absolute top-3 left-3">
            <Badge
              variant="solid"
              color={
                product.badge === 'Sale' ? 'negative' :
                product.badge === 'New' ? 'brand' :
                product.badge === 'Best Seller' ? 'positive' : 'warning'
              }
            >
              {product.badge}
            </Badge>
          </div>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge variant="solid" color="neutral" size="lg">Out of Stock</Badge>
          </div>
        )}
      </div>

      <Card.Body className="space-y-3">
        <div>
          <span className="text-xs text-neutral-500 uppercase tracking-wide">
            {product.category}
          </span>
          <h3 className="font-semibold text-neutral-900 line-clamp-1 mt-1">
            {product.name}
          </h3>
          <p className="text-sm text-neutral-500 line-clamp-2 mt-1">
            {product.description}
          </p>
        </div>

        <Rating rating={product.rating} reviews={product.reviews} />

        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold text-brand-500">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <>
              <span className="text-sm text-neutral-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
              <Badge variant="subtle" color="negative" size="sm">
                -{discount}%
              </Badge>
            </>
          )}
        </div>

        {product.inStock && (
          <div className="flex items-center gap-2 pt-2">
            <QuantitySelector
              value={quantity}
              onChange={setQuantity}
              min={1}
              max={10}
              size="sm"
              className="flex-shrink-0"
            />
            <Button
              size="sm"
              fullWidth
              onClick={() => onAddToCart(product, quantity)}
            >
              Add to Cart
            </Button>
          </div>
        )}
      </Card.Body>
    </Card>
  );
};
