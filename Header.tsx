import { useState } from 'react';
import { Search, MapPin, ShoppingCart, User, Shield, Headset, PhoneCall } from 'lucide-react';
import { useApp } from '@/store/AppContext';
import { Link, useNavigate } from 'react-router-dom';
import { CartDrawer } from './CartDrawer';

export function Header() {
  const { state, dispatch, cartCount, cartTotal } = useApp();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const navigate = useNavigate();

  const filteredProducts = searchQuery.length > 1
    ? state.products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  return (
    <>
      <header className="sticky top-0 z-50 bg-primary border-b border-primary/20">
        <div className="container max-w-5xl mx-auto flex items-center gap-3 py-3 px-4">
          <Link to="/" className="flex items-center gap-1.5 shrink-0">
            <span className="text-xl font-bold text-primary-foreground tracking-tight">blinkit</span>
          </Link>

          <div className="hidden sm:flex items-center gap-1 text-primary-foreground/80 text-xs shrink-0">
            <MapPin className="w-3.5 h-3.5" />
            <div>
              <div className="font-semibold text-primary-foreground text-sm leading-tight">Delivery in 10 minutes</div>
              <div className="text-[11px] opacity-80">Patna, Bihar</div>
            </div>
          </div>

          <div className="flex-1 relative mx-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search for products..."
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setSearchOpen(true); }}
              onFocus={() => setSearchOpen(true)}
              className="w-full pl-9 pr-4 py-2 rounded-lg bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            {searchOpen && searchQuery.length > 1 && (
              <div className="absolute top-full mt-1 left-0 right-0 bg-card rounded-lg blinkit-shadow-lg max-h-72 overflow-y-auto z-50">
                {filteredProducts.length === 0 ? (
                  <div className="p-4 text-sm text-muted-foreground text-center">No products found</div>
                ) : (
                  filteredProducts.map(p => (
                    <button
                      key={p.id}
                      onClick={() => { navigate(`/product/${p.id}`); setSearchOpen(false); setSearchQuery(''); }}
                      className="flex items-center gap-3 w-full px-4 py-2.5 hover:bg-muted/50 text-left transition-colors"
                    >
                      <span className="text-2xl">{p.image}</span>
                      <div>
                        <div className="text-sm font-medium">{p.name}</div>
                        <div className="text-xs text-muted-foreground">₹{p.price} · {p.unit}</div>
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Click-away for search */}
          {searchOpen && <div className="fixed inset-0 z-40" onClick={() => setSearchOpen(false)} />}

          <button
            onClick={() => dispatch({ type: 'SET_ROLE', payload: state.user.role === 'admin' ? 'user' : 'admin' })}
            className="shrink-0 flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-primary-foreground/10 text-primary-foreground text-xs font-medium hover:bg-primary-foreground/20 transition-colors"
          >
            {state.user.role === 'admin' ? <Shield className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{state.user.role === 'admin' ? 'Admin' : 'User'}</span>
          </button>

          {state.user.role === 'admin' && (
            <Link
              to="/admin"
              className="shrink-0 px-3 py-1.5 rounded-lg bg-foreground text-card text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              Dashboard
            </Link>
          )}

          <Link
            to="/support"
            className="hidden md:flex shrink-0 items-center gap-1.5 px-3 py-2 rounded-lg bg-primary-foreground/10 text-primary-foreground text-xs font-medium hover:bg-primary-foreground/20 transition-colors"
          >
            <Headset className="w-4 h-4" />
            Support
          </Link>

          <a
            href="tel:+911800123456"
            className="hidden lg:flex shrink-0 items-center gap-1.5 px-3 py-2 rounded-lg bg-primary-foreground/10 text-primary-foreground text-xs font-medium hover:bg-primary-foreground/20 transition-colors"
          >
            <PhoneCall className="w-4 h-4" />
            Call Us
          </a>

          <button
            onClick={() => setCartOpen(true)}
            className="shrink-0 relative flex items-center gap-1.5 px-3 py-2 rounded-lg bg-accent text-accent-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            <ShoppingCart className="w-4 h-4" />
            {cartCount > 0 && (
              <>
                <span>{cartCount} items</span>
                <span className="text-xs opacity-80">· ₹{cartTotal}</span>
              </>
            )}
            {cartCount === 0 && <span>Cart</span>}
          </button>
        </div>
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
