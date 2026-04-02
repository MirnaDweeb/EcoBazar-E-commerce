import { faHourglass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

export default function ProductNotFound() {
  return (
    <div>
      <div className="d-flex flex-column align-items-center justify-content-center py-5 text-secondary">
        <FontAwesomeIcon icon={faHourglass} className="fs-1 py-2" />
        <div className="fs-5 fw-semibold mb-2">No Products Found</div>
        <div className="small text-secondary">
          Try browsing other categories or check back later.
        </div>
      </div>
    </div>
  );
}