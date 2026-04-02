import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  HouseIcon,
  CaretRightIcon,
  HeartIcon,
  ShoppingCartIcon,
  MinusIcon,
  PlusIcon,
  StarIcon,
} from "@phosphor-icons/react";
import ProductCard from "../../components/ProductCard";
export default function SingleProduct() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("description");
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState("");

  useEffect(() => {
    setLoading(true);
    fetch("/product.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((item) => String(item.id) === String(id));
        setProduct(found || null);
        if (found?.images?.length) {
          setActiveImage(found.images[0]);
        }
        const related = data.filter((item) => item.id !== id).slice(0, 4);
        setRelatedProducts(related);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const increaseQty = () => setQuantity((q) => q + 1);
  const decreaseQty = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container text-center py-5">
        <h2 className="fs-1 fw-semibold text-secondary">Product Not Found</h2>
        <Link to="/product" className="btn btn-success rounded-pill px-4 mt-3">
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-light py-3">
        <div className="container">
          <div className="d-flex align-items-center gap-2 small text-muted">
            <Link to="/" className="text-decoration-none text-muted">
              <HouseIcon size={16} /> Home
            </Link>
            <CaretRightIcon size={12} />
            <Link to="/product" className="text-decoration-none text-muted">
              Products
            </Link>
            <CaretRightIcon size={12} />
            <span className="text-success">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <div className="container py-5">
        <div className="row g-5">
          {/* Product Images - Left Side */}
          <div className="col-12 col-md-6">
            <div className="row g-3">
              {/* Thumbnails */}
              <div className="col-3">
                <div className="d-flex flex-column gap-2">
                  {product.images?.map((img, idx) => (
                    <div
                      key={idx}
                      className={`border rounded-2 p-1 cursor-pointer ${
                        activeImage === img ? "border-success" : "border-secondary"
                      }`}
                      onClick={() => setActiveImage(img)}
                      style={{ cursor: "pointer" }}
                    >
                      <img
                        src={img}
                        alt={`${product.name} thumb`}
                        className="img-fluid rounded-1"
                        style={{ height: "70px", width: "100%", objectFit: "cover" }}
                      />
                    </div>
                  ))}
                </div>
              </div>
              {/* Main Image */}
              <div className="col-9">
                <img
                  src={activeImage}
                  alt={product.name}
                  className="img-fluid rounded-3 shadow-sm"
                  style={{ width: "100%", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>

          {/* Product Info - Right Side */}
          <div className="col-12 col-md-6">
            <h1 className="fs-2 fw-semibold mb-2">{product.name}</h1>
            <div className="d-flex align-items-center gap-3 mb-3">
              <div className="d-flex align-items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <StarIcon
                    key={star}
                    size={18}
                    weight={product.rating?.average >= star ? "fill" : "regular"}
                    color="#f5b342"
                  />
                ))}
                <span className="ms-2 small text-secondary">
                  ({product.rating?.count} Reviews)
                </span>
              </div>
              <div className="text-secondary">
                <span className="fw-semibold">SKU:</span> {product.sku}
              </div>
            </div>

            {/* Price */}
            <div className="d-flex align-items-center gap-3 mb-4 pb-3 border-bottom">
              {product.price?.original_price && (
                <span className="text-decoration-line-through text-secondary fs-5">
                  {product.price.original_price}
                </span>
              )}
              <span className="fs-2 fw-bold text-success">
                {product.price?.discounted_price}
              </span>
              {product.price?.discount_percentage > 0 && (
                <span className="badge bg-danger bg-opacity-10 text-danger px-3 py-2 rounded-pill">
                  {product.price.discount_percentage}% OFF
                </span>
              )}
            </div>

            {/* Availability */}
            <div className="mb-3">
              <span className="fw-semibold">Availability:</span>{" "}
              <span
                className={`badge ${
                  product.availability === "In Stock"
                    ? "bg-success bg-opacity-10 text-success"
                    : "bg-danger bg-opacity-10 text-danger"
                }`}
              >
                {product.availability}
              </span>
            </div>

            {/* Description */}
            <p className="text-secondary mb-4">{product.description}</p>

            {/* Brand & Share */}
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 pb-3 border-bottom">
              <div className="d-flex align-items-center gap-2">
                <span className="fw-semibold">Brand:</span>
                <span>{product.brand}</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <span className="fw-semibold">Share:</span>
                <div className="d-flex gap-2">
                  <button className="btn btn-sm btn-outline-secondary rounded-circle p-1">
                    <i className="bi bi-facebook"></i>
                  </button>
                  <button className="btn btn-sm btn-outline-secondary rounded-circle p-1">
                    <i className="bi bi-twitter-x"></i>
                  </button>
                  <button className="btn btn-sm btn-outline-secondary rounded-circle p-1">
                    <i className="bi bi-pinterest"></i>
                  </button>
                  <button className="btn btn-sm btn-outline-secondary rounded-circle p-1">
                    <i className="bi bi-instagram"></i>
                  </button>
                </div>
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
              <div className="d-flex align-items-center border rounded-pill overflow-hidden">
                <button
                  onClick={decreaseQty}
                  className="btn btn-light border-0 px-3 py-2"
                >
                  <MinusIcon size={16} />
                </button>
                <span className="px-3">{quantity}</span>
                <button
                  onClick={increaseQty}
                  className="btn btn-light border-0 px-3 py-2"
                >
                  <PlusIcon size={16} />
                </button>
              </div>
              <button className="btn btn-success rounded-pill px-5 py-2 d-flex align-items-center gap-2">
                <ShoppingCartIcon size={20} /> Add to Cart
              </button>
              <button className="btn btn-outline-danger rounded-circle p-2">
                <HeartIcon size={20} />
              </button>
            </div>

            {/* Category & Tags */}
            <div>
              <p className="mb-1">
                <span className="fw-semibold">Category:</span> {product.category}
              </p>
              <p>
                <span className="fw-semibold">Tags:</span>{" "}
                {product.tags?.map((tag, idx) => (
                  <span key={idx} className="badge bg-light text-dark me-1">
                    {tag}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-5">
          <ul className="nav nav-tabs border-bottom">
            <li className="nav-item">
              <button
                className={`nav-link border-0 ${
                  activeTab === "description"
                    ? "text-success border-bottom border-success"
                    : "text-secondary"
                }`}
                onClick={() => setActiveTab("description")}
              >
                Description
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link border-0 ${
                  activeTab === "additional"
                    ? "text-success border-bottom border-success"
                    : "text-secondary"
                }`}
                onClick={() => setActiveTab("additional")}
              >
                Additional Info
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link border-0 ${
                  activeTab === "reviews"
                    ? "text-success border-bottom border-success"
                    : "text-secondary"
                }`}
                onClick={() => setActiveTab("reviews")}
              >
                Reviews ({product.rating?.count})
              </button>
            </li>
          </ul>

          <div className="p-4 bg-light rounded-3 mt-3">
            {activeTab === "description" && (
              <p className="text-secondary mb-0">
                {product.detailedDescription || product.description}
              </p>
            )}
            {activeTab === "additional" && (
              <div className="text-secondary">
                <p>
                  <strong>Weight:</strong> {product.additional_information?.weight || "N/A"}
                </p>
                <p>
                  <strong>Organic:</strong>{" "}
                  {product.additional_information?.organic ? "Yes" : "No"}
                </p>
                <p>
                  <strong>Nutrition:</strong> {product.additional_information?.nutrition || "N/A"}
                </p>
              </div>
            )}
            {activeTab === "reviews" && (
              <div className="text-secondary">
                <p>
                  <strong>Average Rating:</strong> {product.rating?.average} / 5
                </p>
                <p>
                  <strong>Total Reviews:</strong> {product.rating?.count}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="bg-light py-5 mt-5">
          <div className="container">
            <h2 className="fs-2 fw-semibold text-center mb-4">Related Products</h2>
            <div className="row g-4">
              {relatedProducts.map((relProduct) => (
                <div key={relProduct.id} className="col-6 col-sm-4 col-md-3">
                  <ProductCard product={relProduct} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}