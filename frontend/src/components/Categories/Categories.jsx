import { useNavigate } from "react-router-dom";
import { CATEGORIES } from "../../utils/constants";

function Categories() {
  const navigate = useNavigate();

  const handleCategoryClick = (catId) => {
    if (catId === "all") {
      navigate("/restaurants");
    } else {
      navigate(`/restaurants?category=${catId}`);
    }
  };

  return (
    <section className="py-5 bg-white w-100">
      <div className="container-fluid container-lg">
        <div className="text-center mb-4">
          <h2 className="fw-bold text-dark mb-2">Explore Cuisines & Categories</h2>
          <p className="text-muted">What are you craving today? Select a category to browse menus.</p>
        </div>

        <div className="row g-3 justify-content-center">
          {CATEGORIES.map((category) => (
            <div key={category.id} className="col-6 col-sm-4 col-md-3 col-lg-2">
              <div
                className="card category-card text-center p-3 h-100 d-flex flex-column align-items-center justify-content-center"
                onClick={() => handleCategoryClick(category.id)}
              >
                <div className="bg-light rounded-circle p-3 mb-2 d-flex align-items-center justify-content-center" style={{ width: 64, height: 64 }}>
                  <span className="fs-2">{category.icon}</span>
                </div>
                <h6 className="fw-semibold text-dark mb-0">{category.name}</h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;