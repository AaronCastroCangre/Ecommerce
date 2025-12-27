import { Input, Button } from '@rappi-ds/ui';

interface HeaderProps {
  cartCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onCartClick: () => void;
}

const SearchIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const CartIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

const UserIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const RappiLogo = () => (
  <div className="flex items-center gap-2">
    <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center">
      <span className="text-white font-bold text-xl">R</span>
    </div>
    <span className="text-2xl font-bold text-neutral-900">
      Rappi<span className="text-brand-500">Store</span>
    </span>
  </div>
);

export const Header = ({ cartCount, searchQuery, onSearchChange, onCartClick }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-neutral-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <RappiLogo />

          <div className="flex-1 max-w-xl hidden md:block">
            <Input
              placeholder="Search products..."
              leftIcon={<SearchIcon />}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              size="sm"
            />
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="hidden sm:flex">
              <UserIcon />
            </Button>

            <div className="relative">
              <Button variant="ghost" size="sm" onClick={onCartClick}>
                <CartIcon />
              </Button>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Mobile search */}
        <div className="pb-4 md:hidden">
          <Input
            placeholder="Search products..."
            leftIcon={<SearchIcon />}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            size="sm"
            fullWidth
          />
        </div>
      </div>
    </header>
  );
};
