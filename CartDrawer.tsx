import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useApp } from '@/store/AppContext';
import { useNavigate } from 'react-router-dom';

interface Props {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: Props) {
  const { state, dispatch, getProduct, cartTotal, cartCount } = useApp();
  const navigate = useNavigate();

  if (!open) return null;

  const deliveryFee = cartTotal > 99 ? 0 : 25;
  const grandTotal = cartTotal + deliveryFee;

  return (
    <>
      <div className="fixed inset-0 bg-foreground/40 z-50 animate-fade-in" onClick={onClose} />
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-card z-50 flex flex-col shadow-2xl animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-accent" />
            <h2 className="font-bold text-lg">My Cart</h2>
            <span className="text-xs text-muted-foreground">({cartCount} items)</span>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-muted transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Delivery badge */}
        <div className="mx-4 mt-3 px-3 py-2 bg-accent/10 rounded-lg flex items-center gap-2">
          <span className="text-sm">⚡</span>
          <span className="text-xs font-medium text-accent">Delivery in 10 minutes</span>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
          {state.cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-3 text-muted-foreground">
              <ShoppingBag className="w-12 h-12 opacity-30" />
              <p className="text-sm">Your cart is empty</p>
            </div>
          ) : (
            state.cart.map(item => {
              const product = getProduct(item.productId);
              if (!product) return null;
              return (
                <div key={item.productId} className="flex items-center gap-3 py-2 border-b border-border/50">
                  <span className="text-3xl">{product.image}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{product.name}</p>
                    <p className="text-[11px] text-muted-foreground">{product.unit}</p>
                    <p className="text-sm font-bold mt-0.5">₹{product.price * item.quantity}</p>
                  </div>
                  <div className="flex items-center bg-accent rounded-lg overflow-hidden shrink-0">
                    <button
                      onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.productId })}
                      className="px-2.5 py-1.5 text-accent-foreground hover:bg-accent/80 transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-2 text-xs font-bold text-accent-foreground">{item.quantity}</span>
                    <button
                      onClick={() => dispatch({ type: 'ADD_TO_CART', payload: item.productId })}
                      className="px-2.5 py-1.5 text-accent-foreground hover:bg-accent/80 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {state.cart.length > 0 && (
          <div className="border-t px-4 py-3 space-y-2 bg-muted/30">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Item total</span>
              <span className="font-medium">₹{cartTotal}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Delivery fee</span>
              <span className={deliveryFee === 0 ? 'text-accent font-medium' : 'font-medium'}>
                {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
              </span>
            </div>
            <div className="flex justify-between text-base font-bold pt-1 border-t">
              <span>Grand total</span>
              <span>₹{grandTotal}</span>
            </div>
            <button
              onClick={() => { onClose(); navigate('/checkout'); }}
              className="w-full py-3 bg-accent text-accent-foreground rounded-xl font-bold text-sm hover:opacity-90 transition-opacity active:scale-[0.98]"
            >
              Proceed to Checkout →
            </button>
          </div>
        )}
      </div>
    </>
  );
}
