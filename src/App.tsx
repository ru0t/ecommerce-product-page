import Header from "./components/Header";
import Product from "./components/ProductImg";
import Info from "./components/ProductInfo";

const App = () => {
  return (
    <>
      <Header />
      <div className="product-container flex w-[70svw] justify-between items-center mt-20 mb-20">
        <Product />
        <Info />
      </div>
    </>
  );
};

export default App;
