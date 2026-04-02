import React from "react";
import BG from "/images/BG.png";
import sobjiHero from "/images/sobjiHero.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

export default function Hero() {
  return (
    <>
      <div className="position-relative py-5" style={{ background: `url(${BG})`, backgroundSize: "cover" }}>
        <div className="container m-auto d-flex flex-column flex-xl-row px-4 h-100 align-items-center position-relative">
          <div className="pe-4">
            <img src={sobjiHero} alt="" className="object-fit-contain w-100" />
          </div>
          <div className="text-center text-xl-start">
            <h4 className="text-success fw-medium">Welcome to shopery</h4>
            <h1 className="display-4 text-center text-xl-start fw-semibold my-4">
              Fresh & Healthy Organic Food
            </h1>
            <div className="mb-3 text-center text-xl-start">
              <h3 className="fs-2 fw-semibold">
                Sale up to <span className="text-warning">30% OFF</span>
              </h3>
              <p>Free shipping on all your order. we deliver, you enjoy</p>
            </div>
            <button className="btn btn-success px-4 py-2 rounded-pill mt-3 d-flex align-items-center gap-2 mx-auto mx-xl-0">
              Shop Now <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}