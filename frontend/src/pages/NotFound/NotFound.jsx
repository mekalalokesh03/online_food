import { Link } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import { FaHome, FaUtensils } from "react-icons/fa";

function NotFound() {
  return (
    <MainLayout>
      <div className="container-fluid container-lg py-5 text-center my-5">
        <div className="card border-0 shadow-sm rounded-4 p-5 max-w-600 mx-auto bg-white">
          <div className="display-1 fw-bold text-danger mb-2">404</div>
          <div className="fs-1 mb-3">🍕🚫</div>
          
          <h3 className="fw-bold text-dark mb-2">Oops! Page Not Found</h3>
          <p className="text-muted mb-4">
            We couldn't find the page you're looking for. It might have been moved, deleted, or the URL might be mistyped.
          </p>

          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Link to="/" className="btn btn-food px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2">
              <FaHome /> Go To Homepage
            </Link>
            <Link to="/restaurants" className="btn btn-food-outline px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2">
              <FaUtensils /> Browse Restaurants
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default NotFound;