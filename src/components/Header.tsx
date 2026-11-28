import { useState } from "react";

import logo from "../assets/logo.svg";
import iconCart from "../assets/icon-cart.svg";
import iconClose from "../assets/icon-close.svg";
import iconMenu from "../assets/icon-menu.svg";
import avatar from "../assets/image-avatar.png";

import Cart from "./CartCard";

type HeaderProps = {
  numItems: number;
  addCart: boolean;
  setNumItems: React.Dispatch<React.SetStateAction<number>>;
};

const Header = ({ numItems, addCart, setNumItems }: HeaderProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  return (
    <div className="header-container flex w-[80svw] items-center justify-between border-b pt-8 pb-8 border-grayish-blue relative">
      <div className="left-nav flex items-center gap-20">
        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="site-navigation"
        >
          <img src={iconMenu} alt="" />
        </button>
        <img src={logo} alt="Logo" />
        <nav
          id="site-navigation"
          className={`site-nav${isMenuOpen ? " is-open" : ""}`}
        >
          <button
            type="button"
            className="mobile-menu-close"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <img src={iconClose} alt="" />
          </button>
          <ul className="flex items-center gap-8 text-dark-grayish-blue">
            <li>
              <a href="" onClick={() => setIsMenuOpen(false)}>Collections</a>
            </li>
            <li>
              <a href="" onClick={() => setIsMenuOpen(false)}>Men</a>
            </li>
            <li>
              <a href="" onClick={() => setIsMenuOpen(false)}>Women</a>
            </li>
            <li>
              <a href="" onClick={() => setIsMenuOpen(false)}>About</a>
            </li>
            <li>
              <a href="" onClick={() => setIsMenuOpen(false)}>Contact</a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="right-nav flex items-center gap-15">
        <button className="relative" onClick={() => setIsOpen(!isOpen)}>
          <img src={iconCart} alt="icon cart" />
          {numItems > 0 && addCart && (
            <span className="absolute bottom-[70%] rounded-full bg-orange text-[10px] px-2">
              {numItems}
            </span>
          )}
        </button>

        <img src={avatar} alt="" className="w-14" />
      </div>

      {isMenuOpen && (
        <button
          type="button"
          className="mobile-menu-backdrop"
          onClick={() => setIsMenuOpen(false)}
          aria-label="Close navigation menu"
        />
      )}

      {isOpen && (
        <Cart numItems={numItems} addCart={addCart} setNumItems={setNumItems} />
      )}
    </div>
  );
};

export default Header;
