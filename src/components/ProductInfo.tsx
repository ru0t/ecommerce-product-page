import iconCart from "../assets/icon-cart.svg";
import iconMinus from "../assets/icon-minus.svg";
import iconPlus from "../assets/icon-plus.svg";

type InfoProps = {
  numItems: number;
  setNumItems: React.Dispatch<React.SetStateAction<number>>;
  setAddCart: React.Dispatch<React.SetStateAction<boolean>>;
};

const Info = ({ numItems, setNumItems, setAddCart }: InfoProps) => {
  return (
    <>
      <div className="product-info flex flex-col w-[50%]">
        <p className="uppercase font-bold text-dark-grayish-blue mb-6">
          Sneaker Company
        </p>
        <h1 className="product-title text-dark-blue font-bold text-5xl mb-10">
          Fall Limited Edition Sneakers
        </h1>
        <p className="text-dark-grayish-blue mb-6">
          These low-profile sneakers are your perfect casual wear companion.
          Featuring a durable rubber outer sole, they’ll withstand everything
          the weather can offer.
        </p>
        <div className="price-details">
          <div className="flex gap-4 items-center mb-4">
            <p className="text-2xl font-bold text-dark-blue">$125.00</p>{" "}
            <span className="bg-dark-blue text-white px-2 rounded">50%</span>
          </div>
          <p className="line-through text-dark-grayish-blue font-bold mb-8">
            $250.00
          </p>
        </div>
        <div className="product-actions flex w-full gap-4">
          <div className="quantity-control flex items-center justify-between w-[40%] bg-light-grayish-blue px-4 py-4 rounded-lg">
            <button
              onClick={() => {
                if (numItems > 0) {
                  setNumItems((num) => num - 1);
                }
              }}
            >
              <img src={iconMinus} alt="" />
            </button>
            <p>{numItems}</p>
            <button onClick={() => setNumItems((num) => num + 1)}>
              <img src={iconPlus} alt="" />
            </button>
          </div>
          <button
            className="add-to-cart flex items-center justify-center w-[60%] bg-orange gap-4 rounded-lg hover:bg-orange-600 active:bg-orange-700"
            onClick={() => setAddCart(true)}
          >
            <img src={iconCart} alt="" />
            <p>Add to cart</p>
          </button>
        </div>
      </div>
    </>
  );
};

export default Info;
