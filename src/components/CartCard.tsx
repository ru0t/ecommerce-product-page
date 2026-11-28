import productImage from "../assets/image-product-1-thumbnail.jpg";
import iconDelete from "../assets/icon-delete.svg";

type CartProps = {
  numItems: number;
  addCart: boolean;
  setNumItems: React.Dispatch<React.SetStateAction<number>>;
};

const Cart = ({ numItems, addCart, setNumItems }: CartProps) => {
  return (
    <>
      <div className="cart-popover absolute right-0 top-full mt-2 z-50 bg-white w-100 shadow-lg">
        <p className="mx-2 my-4">Cart</p>
        <hr className="text-grayish-blue" />
        <div className="cart-content flex px-8 flex-col gap-5 py-6">
          {(!addCart || numItems === 0) && <p>Your cart is empty.</p>}
          {addCart && numItems > 0 && (
            <>
              <div className="cart-item flex justify-between items-center">
                <img
                  src={productImage}
                  alt=""
                  className="cart-item-image w-12 rounded-sm"
                />
                <div className="cart-item-details flex flex-col">
                  <p>Fall Limited Edition Sneakers</p>
                  <p>
                    $125.000 x {numItems}{" "}
                    <span className="font-bold">{`$${numItems * 125}.00`}</span>
                  </p>
                </div>
                <button className="cart-delete">
                  <img
                    src={iconDelete}
                    alt=""
                    className="h-fit"
                    onClick={() => setNumItems(0)}
                  />
                </button>
              </div>
              <button className="cart-checkout bg-orange py-3 rounded-lg">
                Checkout
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Cart;
