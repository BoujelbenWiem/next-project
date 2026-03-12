
import './Header.scss';
import SearchBar from "./searchBar";
import MiniCart from "./miniCart";
import Logo from "./logo";
import { Suspense } from 'react';

function Header() {
  return (
    <header className="header">
      <div className="header__logo">
        <Logo />
      </div>
      <Suspense fallback={<div className="loading-placeholder">Loading...</div>}>
      <div className="header__search">
        <SearchBar  />
      </div>
      </Suspense>

      <Suspense fallback={<div className="loading-placeholder">Loading...</div>}>
      <div className="header__cart">
        <MiniCart/>
      </div>
      </Suspense>
    </header>
  );
}

export default Header;