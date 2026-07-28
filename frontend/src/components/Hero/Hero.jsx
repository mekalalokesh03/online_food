import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch, FaBolt, FaShieldAlt, FaStar } from "react-icons/fa";

function Hero() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/restaurants?query=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      navigate("/restaurants");
    }
  };

  return (
    <section className="hero-section w-100">
      <div className="container-fluid container-lg">
        <div className="row align-items-center g-5">
          {/* Hero Left Content */}
          <div className="col-lg-6 text-center text-lg-start">
            <span className="badge bg-danger-subtle text-danger fs-6 fw-semibold px-3 py-2 rounded-pill mb-3 d-inline-flex align-items-center gap-2">
              <FaBolt className="text-danger" /> Fast & Reliable Delivery in 30 Mins
            </span>

            <h1 className="display-4 fw-bold text-dark lh-sm mb-3">
              Delicious Meals <br />
              <span className="text-danger">Delivered Hot</span> To Your Doorstep.
            </h1>

            <p className="lead text-secondary mb-4">
              Explore top-rated restaurants, authentic cuisines, and mouth-watering dishes with seamless online ordering.
            </p>

            {/* Quick Search Form */}
            <form onSubmit={handleSearchSubmit} className="mb-4">
              <div className="input-group input-group-lg shadow-sm rounded-pill overflow-hidden bg-white border">
                <span className="input-group-text bg-white border-0 ps-3">
                  <FaSearch className="text-muted" />
                </span>
                <input
                  type="text"
                  className="form-control border-0 shadow-none fs-6"
                  placeholder="Search for biryani, pizza, burger..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button type="submit" className="btn btn-food px-4 fs-6">
                  Search
                </button>
              </div>
            </form>

            {/* Quick CTA Buttons & Features */}
            <div className="d-flex flex-wrap align-items-center gap-3 justify-content-center justify-content-lg-start">
              <button
                className="btn btn-food btn-lg px-4 shadow-sm"
                onClick={() => navigate("/restaurants")}
              >
                Order Now
              </button>
              <div className="d-flex align-items-center gap-4 ms-lg-3 text-start">
                <div className="d-flex align-items-center gap-2">
                  <FaStar className="text-warning fs-5" />
                  <div>
                    <div className="fw-bold text-dark lh-1">4.9 / 5</div>
                    <small className="text-muted">10k+ Reviews</small>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <FaShieldAlt className="text-success fs-5" />
                  <div>
                    <div className="fw-bold text-dark lh-1">100% Hygienic</div>
                    <small className="text-muted">Safety Certified</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Right Image Banner */}
          <div className="col-lg-6 text-center">
            <div className="position-relative d-inline-block w-100 max-w-500">
              <img
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800"
                alt="Delicious Pizza Delivery"
                className="img-fluid rounded-4 shadow-lg w-100 object-fit-cover"
                style={{ maxHeight: "420px" }}
              />
              <div className="position-absolute bottom-0 start-0 translate-middle-y bg-white p-3 rounded-3 shadow-lg ms-3 d-none d-sm-flex align-items-center gap-3" style={{ borderLeft: "4px solid #ff385c" }}>
                <span className="fs-1">🚀</span>
                <div className="text-start">
                  <div className="fw-bold text-dark mb-0">Superfast Delivery</div>
                  <small className="text-muted">Average 25 mins</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;