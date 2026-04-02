import { useEffect, useState } from "react";
import SectionTitleBar from "../components/sectionTitleBar";
import ProductCard from "../../../components/ProductCard";
import ProductNotFound from "../../../components/ProductNotFound";

let BestSeller = () => {
  let [products, setProduct] = useState([]);
  useEffect(() => {
    let getProduct = async (amount) => {
      let res = await fetch("/product.json");
      let data = await res.json();
      setProduct(data.splice(0, amount));
    };
    getProduct(5);
  }, []);

  return (
    <>
      <div className="mb-4">
        <SectionTitleBar title={"Best Seller Products"} nextPageLink={"/products"} />

        {products?.length === 0 ? (
          <ProductNotFound />
        ) : (
          <div className="row g-4 container m-auto">
            {products?.map((item, index) => {
              return (
                <div className="col-12 col-md-6 col-lg-3 col-xl-2-4" key={index}>
                  <ProductCard product={item} />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};

export default BestSeller;