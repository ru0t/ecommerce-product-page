import logo from "../assets/logo.svg";
import iconCart from "../assets/icon-cart.svg";
import avatar from "../assets/image-avatar.png";

const Header = () => {
  return (
    <div className="header-container flex w-[80svw] items-center justify-between border-b pt-8 pb-8 border-grayish-blue">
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
        <img src={iconCart} alt="icon cart" />
        <img src={avatar} alt="" className="w-14" />
      </div>
    </div>
  );
};

export default Header;
