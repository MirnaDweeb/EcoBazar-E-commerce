import SectionTitleBar from "../components/sectionTitleBar";
import ProductCard from "../../../components/ProductCard";
import { useEffect, useState } from "react";
import ProductNotFound from "../../../components/ProductNotFound";

export default function FeaturedProduct() {
  const [Products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/product.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  
  const featuredProducts = Products.slice(0, 4);

  return (
    <section className="container m-auto mb-4">
      <SectionTitleBar title={"Featured Product"} nextPageLink={"/products"} />
      {featuredProducts.length === 0 ? (
        <ProductNotFound />
      ) : (
        <div className="row p-3 g-4">
          {featuredProducts.map((item, index) => {
            return (
              <div className="col-12 col-sm-6 col-md-3" key={index}>
                <ProductCard product={item} />
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}