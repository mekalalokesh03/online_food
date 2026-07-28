import { FaShippingFast, FaConciergeBell, FaShieldAlt, FaHeadset } from "react-icons/fa";

function WhyChooseUs() {
  const features = [
    {
      icon: <FaShippingFast className="text-danger fs-1 mb-3" />,
      title: "Lightning Fast Delivery",
      description: "Hot food delivered in under 30 minutes with live GPS tracking."
    },
    {
      icon: <FaConciergeBell className="text-danger fs-1 mb-3" />,
      title: "1000+ Curated Restaurants",
      description: "Enjoy dishes from top local dining partners and popular international chains."
    },
    {
      icon: <FaShieldAlt className="text-danger fs-1 mb-3" />,
      title: "Strict Safety & Hygiene",
      description: "Contactless delivery with temperature checks and sealed tamper-proof packaging."
    },
    {
      icon: <FaHeadset className="text-danger fs-1 mb-3" />,
      title: "24/7 Customer Care",
      description: "Dedicated support team available round the clock to assist your orders."
    }
  ];

  return (
    <section className="py-5 bg-white w-100">
      <div className="container-fluid container-lg">
        <div className="text-center mb-5">
          <h2 className="fw-bold text-dark mb-2">Why Choose FoodHub?</h2>
          <p className="text-muted">The best food ordering experience tailored for foodies everywhere.</p>
        </div>

        <div className="row g-4 text-center">
          {features.map((item, idx) => (
            <div key={idx} className="col-12 col-sm-6 col-lg-3">
              <div className="p-4 rounded-4 bg-light h-100 border-0 shadow-sm transition">
                {item.icon}
                <h5 className="fw-bold text-dark mb-2">{item.title}</h5>
                <p className="text-secondary small mb-0">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;