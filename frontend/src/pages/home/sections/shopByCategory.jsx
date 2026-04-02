import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";
import SectionTitleBar from "../components/sectionTitleBar";
import { Link } from "react-router-dom";

import { useEffect, useRef, useState } from "react";

import sectionBg from "/images/BG2.png";

let CategoryCard = ({ data }) => {
  let { image, title, productCount } = data;
  return (
    <div className="text-center border border-secondary py-3 rounded-3 flex-shrink-0 px-4" style={{ minWidth: "180px" }}>
      <img src={image} className="d-block mx-auto mb-3" alt="" />
      <p className="fs-6 fw-semibold text-success">{title}</p>
      <p className="small text-secondary mb-0">{productCount} products</p>
    </div>
  );
};

let ShopByCategory = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      const res = await fetch("/categories.json");
      const data = await res.json();
      setCategories(data);
    };
    fetchCategories();
  }, []);

  let scrollContainerRef = useRef(null);
  let scrollFactor = 200;

  let scrollLeft = () => {
    let scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.scrollBy({
        left: -scrollFactor,
        behavior: "smooth",
      });
    }
  };

  let scrollRight = () => {
    let scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.scrollBy({
        left: scrollFactor,
        behavior: "smooth",
      });
    }
  };

  return (
    <div
      className="m-auto py-4 bg-cover mb-4"
      style={{ backgroundImage: `url(${sectionBg})` }}
    >
      <SectionTitleBar title={"Shop by Top Categories"} nextPageLink={"/products"} />
      <div className="container m-auto">
        <div className="d-flex align-items-center justify-content-between gap-3">
          <button
            onClick={scrollLeft}
            className="btn btn-outline-secondary rounded-circle p-2 d-flex align-items-center justify-content-center"
            style={{ width: "48px", height: "48px" }}
          >
            <ArrowLeftIcon size={24} />
          </button>
          <div
            className="d-flex flex-1 gap-3 overflow-auto"
            ref={scrollContainerRef}
            style={{ scrollbarWidth: "thin", overflowX: "auto" }}
          >
            {categories.map((items, index) => {
              return (
                <Link to={`/products?category=${items.title}`} key={index} className="text-decoration-none">
                  <CategoryCard data={items} />
                </Link>
              );
            })}
          </div>
          <button
            onClick={scrollRight}
            className="btn btn-outline-secondary rounded-circle p-2 d-flex align-items-center justify-content-center"
            style={{ width: "48px", height: "48px" }}
          >
            <ArrowRightIcon size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShopByCategory;