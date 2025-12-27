import { Modal, Button, QuantitySelector } from '@rappi-ds/ui';
import type { Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveItem: (productId: number) => void;
}

const TrashIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

export const CartDrawer = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
}: CartDrawerProps) => {
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const shipping = subtotal > 50 ? 0 : 4.99;
  const total = subtotal + shipping;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md">
      <Modal.Header>Shopping Cart ({items.length})</Modal.Header>
      <Modal.Body className="max-h-[60vh]">
        {items.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 mx-auto mb-4 bg-neutral-100 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-neutral-900 mb-2">Your cart is empty</h3>
            <p className="text-neutral-500 mb-4">Looks like you haven't added anything yet.</p>
            <Button onClick={onClose}>Continue Shopping</Button>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-4 p-3 bg-neutral-50 rounded-xl"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-neutral-900 truncate">
                    {item.product.name}
                  </h4>
                  <p className="text-sm text-neutral-500">{item.product.category}</p>
                  <p className="text-brand-500 font-semibold mt-1">
                    ${item.product.price.toFixed(2)}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <button
                    onClick={() => onRemoveItem(item.product.id)}
                    className="text-neutral-400 hover:text-negative-500 transition-colors"
                  >
                    <TrashIcon />
                  </button>
                  <QuantitySelector
                    value={item.quantity}
                    onChange={(qty) => onUpdateQuantity(item.product.id, qty)}
                    min={1}
                    max={10}
                    size="sm"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal.Body>
      {items.length > 0 && (
        <Modal.Footer className="flex-col items-stretch gap-4">
          <div className="space-y-2 w-full">
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500">Subtotal</span>
              <span className="font-medium">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500">Shipping</span>
              <span className="font-medium">
                {shipping === 0 ? (
                  <span className="text-positive-500">Free</span>
                ) : (
                  `$${shipping.toFixed(2)}`
                )}
              </span>
            </div>
            {subtotal < 50 && (
              <p className="text-xs text-neutral-500">
                Add ${(50 - subtotal).toFixed(2)} more for free shipping!
              </p>
            )}
            <div className="flex justify-between text-lg font-bold pt-2 border-t border-neutral-200">
              <span>Total</span>
              <span className="text-brand-500">${total.toFixed(2)}</span>
            </div>
          </div>
          <div className="flex gap-3 w-full">
            <Button variant="outline" onClick={onClose} fullWidth>
              Continue Shopping
            </Button>
            <Button fullWidth>Checkout</Button>
          </div>
        </Modal.Footer>
      )}
    </Modal>
  );
};
