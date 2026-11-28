const Cart = () => {
  return (
    <>
      <div className="absolute right-0 -bottom-45 bg-white w-75 shadow-lg">
        <p className="mx-2 my-4">Cart</p>
        <hr className="text-grayish-blue" />
        <div className="flex items-center justify-center py-14">
          <p>Your cart is empty.</p>
        </div>
      </div>
    </>
  );
};

export default Cart;
