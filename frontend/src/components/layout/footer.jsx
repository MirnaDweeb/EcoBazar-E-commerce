import {
  FacebookLogoIcon,
  LinkedinLogoIcon,
  PinterestLogoIcon,
  TwitterLogoIcon,
} from "@phosphor-icons/react";
import { Logo } from "../logo";
import footerBg from "/images/footer-bg.png";

let Section = ({ title, links }) => {
  return (
    <div className="mb-4">
      <h3 className="fs-5 fw-light"> {title} </h3>
      <div className="bg-primary rounded-pill" style={{ height: "4px", width: "32px" }}></div>
      <div className="mt-4 text-secondary d-flex flex-column fw-light gap-1">
        {links?.map((item, index) => {
          let { link, text } = item;
          return (
            <a href={link} key={index} className="text-decoration-none text-secondary hover-text-white">
              {" "}
              {text}
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default function Footer(params) {
  let section1 = [
    {
      link: "#",
      text: "My Account",
    },
    {
      link: "#",
      text: "Order history",
    },
    {
      link: "#",
      text: "Shopping card",
    },
    {
      link: "#",
      text: "Wishlist",
    },
  ];
  let section2 = [
    {
      link: "#",
      text: "Contact",
    },
    {
      link: "#",
      text: "FAQ",
    },
    {
      link: "#",
      text: "Privacy Policy",
    },
    {
      link: "#",
      text: "Terms & Condtion",
    },
  ];
  let section3 = [
    {
      link: "#",
      text: "About",
    },
    {
      link: "#",
      text: "Shop",
    },
    {
      link: "#",
      text: "Track order",
    },
    {
      link: "#",
      text: "Product",
    },
  ];

  return (
    <>
      <footer
        className="bg-dark bg-no-repeat bg-cover text-white"
        style={{ backgroundImage: `url(${footerBg})` }}
      >
        <div className="container m-auto row g-4 p-4 py-5">
          {/* footer about  */}
          <div className="col-12 col-md-6 col-lg-3 mb-4">
            <div className="mb-4">
              <Logo />
            </div>
            <p className="text-secondary">
              Morbi cursus porttitor enim lobortis molestie. Duis gravida turpis
              dui, eget bibendum magn.
            </p>
            <div className="d-flex align-items-center gap-2 mt-3">
              <div className="bg-primary text-white p-3 rounded-circle d-flex align-items-center justify-content-center" style={{ width: "fit-content", height: "fit-content" }}>
                <FacebookLogoIcon weight="fill" size={24} />
              </div>
              <div className="hover-bg-primary text-white p-3 rounded-circle d-flex align-items-center justify-content-center" style={{ width: "fit-content", height: "fit-content", cursor: "pointer" }}>
                <TwitterLogoIcon weight="fill" size={24} />
              </div>
              <div className="hover-bg-primary text-white p-3 rounded-circle d-flex align-items-center justify-content-center" style={{ width: "fit-content", height: "fit-content", cursor: "pointer" }}>
                <PinterestLogoIcon weight="fill" size={24} />
              </div>
              <div className="hover-bg-primary text-white p-3 rounded-circle d-flex align-items-center justify-content-center" style={{ width: "fit-content", height: "fit-content", cursor: "pointer" }}>
                <LinkedinLogoIcon weight="fill" size={24} />
              </div>
            </div>
          </div>

          {/* my account section  */}
          <div className="col-12 col-md-6 col-lg-2">
            <Section title={"My account"} links={section1} />
          </div>

          {/* help section  */}
          <div className="col-12 col-md-6 col-lg-2">
            <Section title={"help"} links={section2} />
          </div>

          {/* Proxy section  */}
          <div className="col-12 col-md-6 col-lg-2">
            <Section title={"Proxy"} links={section3} />
          </div>

          {/* Download mobile app section  */}
          <div className="col-12 col-md-6 col-lg-3">
            <div className="mb-4">
              <h3 className="fs-5 fw-light"> Download Mobile App</h3>
              <div className="bg-primary rounded-pill" style={{ height: "4px", width: "32px" }}></div>
            </div>
            <div className="d-flex flex-column flex-lg-row gap-3">
              <img className="w-100 w-lg-75" src="/images/App Store.png" alt="" />
              <img className="w-100 w-lg-75" src="/images/Google Play.png" alt="" />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}