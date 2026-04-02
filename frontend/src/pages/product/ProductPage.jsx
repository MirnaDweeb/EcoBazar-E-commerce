import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CaretRightIcon, HouseIcon } from "@phosphor-icons/react";
import ProductCard from "../../components/ProductCard";

export default function ProductPage() {
  const [searchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category");
  
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  useEffect(() => {
    fetch("/product.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  // Filter products by category (if category exists in URL)
  const filteredProducts = categoryFromUrl
    ? products.filter(
        (product) => product.category.toLowerCase() === categoryFromUrl.toLowerCase()
      )
    : products;

  // Pagination logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  // Reset to page 1 when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [categoryFromUrl]);

  return (
    <div>
      {/* Hero Section - Breadcrumb */}
      <div className="bg-[url(/images/shopHero.jpg)] bg-cover bg-center">
        <div className="bg-dark bg-opacity-50 text-white w-100">
          <div className="py-3 px-3 d-flex align-items-center gap-3 fs-5 container m-auto">
            <HouseIcon /> Home <CaretRightIcon /> Products
            {categoryFromUrl && (
              <>
                <CaretRightIcon /> <span className="text-success">{categoryFromUrl}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container m-auto py-4 my-4">
        {/* Show category title if filtered */}
        {categoryFromUrl && (
          <h2 className="fs-3 fw-semibold mb-4">
            {categoryFromUrl} Products
          </h2>
        )}

        {currentProducts.length === 0 ? (
          <div className="text-center py-5">
            <p className="text-secondary">No products found in this category.</p>
          </div>
        ) : (
          <>
            <div className="row g-4">
              {currentProducts.map((product) => (
                <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="d-flex justify-content-center gap-2 mt-5">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  disabled={currentPage === 1}
                  className="btn btn-outline-secondary rounded-pill px-3"
                >
                  Prev
                </button>

                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index + 1)}
                    className={`btn rounded-pill px-3 ${
                      currentPage === index + 1
                        ? "btn-success text-white"
                        : "btn-outline-secondary"
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}

                <button
                  onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="btn btn-outline-secondary rounded-pill px-3"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}