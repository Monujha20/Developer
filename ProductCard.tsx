import { Plus, Minus } from 'lucide-react';
import { useApp } from '@/store/AppContext';
import { Product } from '@/data/mockData';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export function ProductCard({ product }: { product: Product }) {
  const { dispatch, getCartQuantity } = useApp();
  const qty = getCartQuantity(product.id);
  const navigate = useNavigate();

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch({ type: 'ADD_TO_CART', payload: product.id });
    if (qty === 0) toast.success(`${product.name} added to cart`);
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch({ type: 'REMOVE_FROM_CART', payload: product.id });
  };

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="group bg-card rounded-xl blinkit-shadow p-3 cursor-pointer hover:blinkit-shadow-lg transition-all duration-200 animate-fade-in relative"
    >
      {product.tag && (
        <span className="absolute top-2 left-2 bg-accent text-accent-foreground text-[10px] font-bold px-2 py-0.5 rounded-md z-10">
          {product.tag}
        </span>
      )}
      {product.discount > 0 && (
        <span className="absolute top-2 right-2 bg-accent text-accent-foreground text-[10px] font-bold px-1.5 py-0.5 rounded-md z-10">
          {product.discount}% OFF
        </span>
      )}

      <div className="flex items-center justify-center h-24 mb-2">
        <span className="text-5xl group-hover:scale-110 transition-transform duration-200">{product.image}</span>
      </div>

      <div className="space-y-1">
        <div className="flex items-center gap-1">
          <span className="text-xs bg-accent/10 text-accent px-1.5 py-0.5 rounded font-medium">
            ⏱ 10 MINS
          </span>
        </div>
        <h3 className="text-sm font-semibold leading-tight line-clamp-2">{product.name}</h3>
        <p className="text-[11px] text-muted-foreground">{product.unit}</p>

        <div className="flex items-center justify-between pt-1">
          <div>
            <span className="text-sm font-bold">₹{product.price}</span>
            {product.discount > 0 && (
              <span className="text-[11px] text-muted-foreground line-through ml-1">₹{product.originalPrice}</span>
            )}
          </div>

          {qty === 0 ? (
            <button
              onClick={handleAdd}
              className="flex items-center gap-1 px-3 py-1.5 border-2 border-accent text-accent rounded-lg text-xs font-bold hover:bg-accent hover:text-accent-foreground transition-colors active:scale-95"
            >
              ADD
            </button>
          ) : (
            <div className="flex items-center gap-0 bg-accent rounded-lg overflow-hidden animate-pop">
              <button onClick={handleRemove} className="px-2 py-1.5 text-accent-foreground hover:bg-accent/80 transition-colors active:scale-90">
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-2 text-xs font-bold text-accent-foreground min-w-[20px] text-center">{qty}</span>
              <button onClick={handleAdd} className="px-2 py-1.5 text-accent-foreground hover:bg-accent/80 transition-colors active:scale-90">
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {product.stock <= 5 && product.stock > 0 && (
          <p className="text-[10px] text-destructive font-medium">Only {product.stock} left!</p>
        )}
      </div>
    </div>
  );
}
