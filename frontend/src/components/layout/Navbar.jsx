import { Logo } from "../logo";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  CaretDownIcon,
  ListIcon,
  MagnifyingGlassIcon,
  PhoneCallIcon,
  XIcon,
} from "@phosphor-icons/react";

let navData = [
  { name: "Home", link: "/", downArray: true },
  { name: "Shop", link: "/products", downArray: true },  // ← هنا التغيير الوحيد
  { name: "Pages", link: "/pages", downArray: true },
  { name: "Blogs", link: "/blogs", downArray: true },
  { name: "About Us", link: "/about", downArray: false },
];

export default function Navbar() {
  let [navBarOpen, setNavBarOpen] = useState(false);
  return (
    <div className="bg-success bg-opacity-10 shadow-lg sticky-top z-50">
      <div className="bg-white py-4 px-3 px-lg-0">
        <div className="container m-auto d-flex justify-content-between align-items-center py-2 px-1">
          <div className="d-lg-none" onClick={() => setNavBarOpen(true)}>
            <ListIcon size={32} />
          </div>
        
          <div
            className={
              "position-fixed top-0 start-0 bg-white h-100 d-flex flex-column justify-content-between overflow-hidden transition-all d-lg-none " +
              (navBarOpen ? " w-75 " : " w-0 ")
            }
            style={{ transition: "all 0.3s ease" }}
          >
            <div className="p-4">
              <div className="d-flex align-items-center justify-content-between mb-4">
                <Logo />
                <XIcon
                  size={32}
                  onClick={() => setNavBarOpen(false)}
                  className="position-absolute top-0 end-0 cursor-pointer"
                  style={{ cursor: "pointer", top: "1rem", right: "1rem" }}
                />
              </div>

              <div className="d-flex flex-column gap-4">
                {navData.map((item, index) => {
                  return (
                    <Link to={item.link} key={index}>
                      <div className="d-flex align-items-center justify-content-between w-100 text-secondary fw-bold">
                        <li className="list-unstyled"> {item.name}</li>
                        {item.downArray ? (
                          <CaretDownIcon size={18} weight="fill" />
                        ) : null}
                      </div>
                    </Link>
                  );
                })}
                
                <div className="d-flex flex-column gap-2 mt-3">
                  <Link to="/login" className="btn btn-outline-success rounded-pill w-100">
                    Sign In
                  </Link>
                  <Link to="/signup" className="btn btn-success rounded-pill w-100">
                    Sign Up
                  </Link>
                </div>
              </div>
            </div>
            <div className="d-flex flex-column align-items-center gap-4 p-4">
              <div className="d-none d-xl-block">
                <button className="d-flex align-items-center gap-2 btn btn-link text-decoration-none">
                  <PhoneCallIcon size={32} />
                  <span className="text-secondary">+880 1735 699781</span>
                </button>
              </div>
              <div className="d-flex align-items-center gap-4 w-100 justify-content-evenly">
                <span>
                  <MagnifyingGlassIcon size={36} />
                </span>
                
              </div>
            </div>
          </div>
          <Logo />
          <div className="gap-4 d-none d-lg-flex">
            {navData.map((item, index) => {
              return (
                <div
                  className="d-flex align-items-center gap-2 text-secondary"
                  key={index}
                >
                  <Link to={item.link} className="text-decoration-none text-secondary"> {item.name}</Link>
                  {item.downArray ? <CaretDownIcon size={16} /> : null}
                </div>
              );
            })}
          </div>
          <div className="d-flex align-items-center gap-3">
            <div className="d-none d-xl-block">
              <button className="d-flex align-items-center gap-2 btn btn-link text-decoration-none">
                <PhoneCallIcon size={32} />
                <span className="text-secondary">+880 1735 699781</span>
              </button>
            </div>
            <div className="d-flex align-items-center gap-3">
              <span>
                <MagnifyingGlassIcon size={36} />
              </span>
            
              <div className="d-flex gap-2">
                <Link to="/login" className="btn btn-sm btn-outline-success rounded-pill">
                  Sign In
                </Link>
                <Link to="/signup" className="btn btn-sm btn-success rounded-pill">
                  Sign Up
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}