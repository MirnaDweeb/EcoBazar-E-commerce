import { faLeaf } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { Link } from "react-router-dom";
export function Logo() {
  return (
    <Link to="/" className="fs-1 fw-bold d-flex align-items-center gap-2 text-decoration-none text-dark">
      <FontAwesomeIcon icon={faLeaf} className="text-success" />
      Ecobazar
    </Link>
  );
}