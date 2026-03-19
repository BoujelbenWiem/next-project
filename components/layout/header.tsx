// components/layout/Header.tsx
import './Header.scss';
import { Suspense } from 'react';
import SearchBar from "./searchBar";
import MiniCart from "./miniCart";
import Logo from "./logo";

function Header() {
  return (
    <header className="header">
      <Logo />
      
      {/* ✅ Suspense requis pour useSearchParams */}
      <Suspense fallback={<div className="search-placeholder" />}>
        <SearchBar />
      </Suspense>

      {/* ✅ Suspense aussi pour MiniCart si il utilise useSearchParams */}
      <Suspense fallback={<div className="cart-placeholder" />}>
        <MiniCart />
      </Suspense>
    </header>
  );
}

export default Header;