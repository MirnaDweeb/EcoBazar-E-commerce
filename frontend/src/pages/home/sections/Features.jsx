import Icon from "/images/features/Icon.png";
import Icon1 from "/images/features/Icon-1.png";
import Icon2 from "/images/features/Icon-2.png";
import Icon3 from "/images/features/Icon-3.png";

let FeaturesSection = () => {
  let features = [
    {
      title: "Free Shipping",
      subTitle: "Free shipping with discount",
      icon: Icon,
    },
    {
      title: "Great Support 24/7",
      subTitle: "Instant access to Contact",
      icon: Icon1,
    },
    {
      title: "100% Secure Payment",
      subTitle: "We ensure your money is save",
      icon: Icon2,
    },
    {
      title: "Money-Back Guarantee",
      subTitle: "30 days money-back",
      icon: Icon3,
    },
  ];

  return (
    <>
      <section className="container m-auto">
        <div className="row border-bottom border-secondary">
          {features.map((item, index) => {
            return (
              <div
                className="col-12 col-sm-6 col-md-3 d-flex flex-column gap-3 text-center py-4 align-items-center justify-content-center border-bottom border-3 border-transparent hover-border-primary"
                key={index}
                style={{ transition: "all 0.3s ease" }}
              >
                <img src={item.icon} style={{ width: "72px" }} alt="" />
                <div className="mb-2">
                  <h4 className="fs-5 fw-semibold">{item.title}</h4>
                  <p className="text-secondary mb-0">{item.subTitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default FeaturesSection;