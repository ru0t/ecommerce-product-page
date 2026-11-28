import { useState } from "react";

import logo from "../assets/logo.svg";
import iconCart from "../assets/icon-cart.svg";
import avatar from "../assets/image-avatar.png";

import Cart from "./CartCard";

type HeaderProps = {
  numItems: number;
  addCart: boolean;
  setNumItems: React.Dispatch<React.SetStateAction<number>>;
};

const Header = ({ numItems, addCart, setNumItems }: HeaderProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  return (
    <div className="header-container flex w-[80svw] items-center justify-between border-b pt-8 pb-8 border-grayish-blue relative">
      <div className="left-nav flex items-center gap-20">
        <img src={logo} alt="Logo" />
        <nav>
          <ul className="flex items-center gap-8 text-dark-grayish-blue">
            <li>
              <a href="">Collections</a>
            </li>
            <li>
              <a href="">Men</a>
            </li>
            <li>
              <a href="">Women</a>
            </li>
            <li>
              <a href="">About</a>
            </li>
            <li>
              <a href="">Contact</a>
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

      {isOpen && (
        <Cart numItems={numItems} addCart={addCart} setNumItems={setNumItems} />
      )}
    </div>
  );
};

export default Header;
