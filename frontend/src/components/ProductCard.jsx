import React from "react";
import { Link } from "react-router-dom";
import { HeartIcon, ShoppingCartIcon, EyeIcon } from "@phosphor-icons/react";

export default function ProductCard({ product }) {
  const getPrice = (priceObj, type = "discounted_price") => {
    if (!priceObj) return 0;
    let value = priceObj[type] ?? priceObj.original_price ?? 0;
    return Number(value) || 0;
  };

  return (
    <div className="card h-100 border-0 shadow-sm rounded-3 overflow-hidden group position-relative">
      <Link to={`/product/${product.id}`} className="text-decoration-none">
        {/* Product Image */}
        <div className="position-relative overflow-hidden bg-light">
          {product.images?.[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="card-img-top"
              style={{ height: "200px", objectFit: "cover" }}
            />
          ) : (
            <div
              className="d-flex align-items-center justify-content-center bg-light"
              style={{ height: "200px" }}
            >
              <span className="text-secondary">No Image</span>
            </div>
          )}
          {/* Discount Badge */}
          {product.price?.discount_percentage > 0 && (
            <span className="position-absolute top-0 start-0 bg-danger text-white small fw-semibold px-2 py-1 m-2 rounded-1">
              {product.price.discount_percentage}% OFF
            </span>
          )}
        </div>

        {/* Product Info */}
        <div className="card-body p-3">
          <h5 className="card-title fw-semibold fs-6 text-dark text-truncate mb-1">
            {product.name}
          </h5>
          <p className="card-text text-secondary small mb-2">{product.category}</p>

          {/* Price */}
          <div className="d-flex align-items-center gap-2 mb-2">
            <span className="fw-bold text-success fs-5">
              ${getPrice(product.price, "discounted_price").toFixed(2)}
            </span>
            {product.price?.original_price && (
              <span className="text-decoration-line-through text-secondary small">
                ${getPrice(product.price, "original_price").toFixed(2)}
              </span>
            )}
          </div>

          {/* Rating */}
          <div className="d-flex align-items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <i
                key={star}
                className={`bi bi-star-fill ${
                  product.rating?.average >= star ? "text-warning" : "text-secondary opacity-25"
                }`}
                style={{ fontSize: "12px" }}
              ></i>
            ))}
            <span className="small text-secondary ms-1">({product.rating?.count || 0})</span>
          </div>
        </div>
      </Link>

    </div>
  );
}