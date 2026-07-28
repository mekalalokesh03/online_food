import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import { register } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";
import { FaUser, FaEnvelope, FaLock, FaUserPlus } from "react-icons/fa";

function Register() {
  const navigate = useNavigate();
  const { loginUser } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      const data = await register({ fullName, email, password });
      loginUser(data);
      setLoading(false);
      navigate("/restaurants");
    } catch {
      setLoading(false);
      setErrorMessage("Registration failed. Please try again.");
    }
  };

  return (
    <MainLayout>
      <div className="container-fluid container-lg py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-7 col-lg-5">
            <div className="card border-0 shadow-lg rounded-4 p-4 p-md-5 bg-white">
              <div className="text-center mb-4">
                <div className="bg-danger text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-2" style={{ width: 56, height: 56 }}>
                  <FaUserPlus size={24} />
                </div>
                <h3 className="fw-bold text-dark mb-1">Create Account</h3>
                <p className="text-muted small">Join FoodHub for fast delivery, discounts & rewards</p>
              </div>

              {errorMessage && (
                <div className="alert alert-danger py-2 small rounded-3 mb-3">
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleRegisterSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Full Name</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light"><FaUser className="text-muted" /></span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="John Doe"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold small">Email Address</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light"><FaEnvelope className="text-muted" /></span>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold small">Password</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light"><FaLock className="text-muted" /></span>
                    <input
                      type="password"
                      className="form-control"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-food w-100 py-2 fs-6 shadow-sm mb-3" disabled={loading}>
                  {loading ? "Creating Account..." : "Sign Up"}
                </button>
              </form>

              <div className="text-center small text-muted">
                Already have an account?{" "}
                <Link to="/login" className="text-danger fw-semibold text-decoration-none">
                  Log In
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default Register;