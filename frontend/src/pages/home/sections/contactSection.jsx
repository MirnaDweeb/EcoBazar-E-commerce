let Contact = () => {
  return (
    <div className="row g-4 my-4 container m-auto p-3 p-md-0">
      <div className="col-12 col-md-6">
        <div className="row g-4">
          <div className="col-12 col-lg-6">
            <div className="p-4 border border-secondary mb-2">
              <img src="/images/contact-icons/Icon.png" alt="" className="mb-2" />
              <p className="small mb-1">OUR LOCATION</p>
              <p className="small text-secondary mb-0">158/1 Hajibari ga, Mohakhali, Dhaka</p>
            </div>
          </div>
          <div className="col-12 col-lg-6">
            <div className="p-4 border border-secondary mb-2">
              <img src="/images/contact-icons/Icon-1.png" alt="" className="mb-2" />
              <p className="small mb-1">CALL US 24/7</p>
              <p className="fs-5 text-success mb-0">+880 1735-699781</p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-12 col-md-6">
        <div className="p-4 border border-secondary h-100">
          <img src="/images/contact-icons/Icon-2.png" alt="" className="mb-2" />
          <p className="small mb-2">SUBSCRIBE TO NEWSLETTER</p>
          <div className="d-flex border border-secondary align-items-center justify-content-between rounded-pill overflow-hidden">
            <input
              type="text"
              placeholder="Enter your email"
              className="flex-grow-1 px-3 py-2 border-0"
              style={{ outline: "none" }}
            />
            <button className="btn btn-success fw-semibold px-4 py-2 rounded-pill">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;