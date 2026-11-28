import { useState } from "react";
import Header from "./components/Header";
import Product from "./components/ProductImg";
import Info from "./components/ProductInfo";

const App = () => {
  const [numItems, setNumItems] = useState<number>(0);
  return (
    <>
      <Header />
      <div className="product-container flex w-[70svw] justify-between items-center mt-20 mb-20">
        <Product />
        <Info numItems={numItems} setNumItems={setNumItems} />
      </div>
    </>
  );
};

export default App;
