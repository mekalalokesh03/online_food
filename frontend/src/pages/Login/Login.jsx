import { useState, useEffect } from "react";
import { useNavigate, Link, useLocation, useSearchParams } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import { login } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";
import { FaEnvelope, FaLock, FaSignInAlt, FaUserShield, FaRedo, FaShieldAlt, FaCheckCircle } from "react-icons/fa";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const isRegisteredRedirect = searchParams.get("registered") === "true";
  const from = location.state?.from?.pathname || "/";

  const { loginUser } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState(
    isRegisteredRedirect ? "Account created successfully! Please log in with your credentials." : ""
  );

  // CAPTCHA State
  const [captchaCode, setCaptchaCode] = useState("");
  const [userCaptchaInput, setUserCaptchaInput] = useState("");
  const [captchaError, setCaptchaError] = useState("");

  const generateCaptcha = () => {
    const chars = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
    let result = "";
    for (let i = 0; i < 4; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(result);
    setUserCaptchaInput("");
    setCaptchaError("");
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setCaptchaError("");

    // Validate CAPTCHA
    if (userCaptchaInput.trim().toUpperCase() !== captchaCode) {
      setCaptchaError("Incorrect CAPTCHA code. Please try again.");
      generateCaptcha();
      return;
    }

    setLoading(true);

    try {
      const data = await login({ email, password });
      loginUser(data);
      setLoading(false);
      navigate(from, { replace: true });
    } catch (err) {
      setLoading(false);
      setErrorMessage(err.message || "Invalid email or password. Access denied.");
      generateCaptcha();
    }
  };

  const fillDemoUser = () => {
    setEmail("user@foodhub.com");
    setPassword("password123");
  };

  const fillDemoAdmin = () => {
    setEmail("admin@foodhub.com");
    setPassword("admin123");
  };

  return (
    <MainLayout>
      <div className="container-fluid container-lg py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-7 col-lg-5">
            <div className="card border-0 shadow-lg rounded-4 p-4 p-md-5 bg-white">
              <div className="text-center mb-4">
                <div className="bg-danger text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-2" style={{ width: 56, height: 56 }}>
                  <FaSignInAlt size={24} />
                </div>
                <h3 className="fw-bold text-dark mb-1">Welcome Back</h3>
                <p className="text-muted small">Sign in securely to manage orders & food preferences</p>
              </div>

              {successMessage && (
                <div className="alert alert-success py-2 small rounded-3 mb-3 d-flex align-items-center gap-2">
                  <FaCheckCircle /> {successMessage}
                </div>
              )}

              {errorMessage && (
                <div className="alert alert-danger py-2 small rounded-3 mb-3">
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleLoginSubmit}>
                {/* Email */}
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Email Address</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light"><FaEnvelope className="text-muted" /></span>
                    <input
                      className="form-control"
                      placeholder="name@example.com"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Password</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light"><FaLock className="text-muted" /></span>
                    <input
                      className="form-control"
                      placeholder="••••••••"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* CAPTCHA Protection Section */}
                <div className="mb-4 bg-light p-3 rounded-3 border">
                  <label className="form-label fw-semibold small text-dark d-flex align-items-center gap-1 mb-2">
                    <FaShieldAlt className="text-danger" /> Security CAPTCHA Verification
                  </label>
                  
                  <div className="d-flex align-items-center gap-3 mb-2">
                    {/* Visual CAPTCHA Box */}
                    <div
                      className="user-select-none bg-dark text-white fw-bold fs-4 px-4 py-2 rounded-3 tracking-widest text-center"
                      style={{
                        letterSpacing: "8px",
                        background: "linear-gradient(45deg, #111, #333)",
                        fontFamily: "monospace",
                        fontStyle: "italic"
                      }}
                    >
                      {captchaCode}
                    </div>

                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-sm d-flex align-items-center gap-1"
                      onClick={generateCaptcha}
                      title="Refresh CAPTCHA"
                    >
                      <FaRedo /> Refresh
                    </button>
                  </div>

                  <input
                    type="text"
                    className="form-control text-uppercase"
                    placeholder="Enter 4-character CAPTCHA code"
                    value={userCaptchaInput}
                    onChange={(e) => setUserCaptchaInput(e.target.value)}
                    required
                  />

                  {captchaError && <small className="text-danger d-block mt-1">{captchaError}</small>}
                </div>

                <button type="submit" className="btn btn-food w-100 py-2 fs-6 shadow-sm mb-3" disabled={loading}>
                  {loading ? "Signing in..." : "Login"}
                </button>
              </form>

              {/* Quick Demo Credentials Autofill */}
              <div className="bg-light p-3 rounded-3 mb-4 text-center border">
                <div className="small fw-semibold text-secondary mb-2">⚡ Quick Fill Demo Login:</div>
                <div className="d-flex justify-content-center gap-2">
                  <button className="btn btn-sm btn-outline-dark" onClick={fillDemoUser}>
                    Demo Customer
                  </button>
                  <button className="btn btn-sm btn-outline-danger d-flex align-items-center gap-1" onClick={fillDemoAdmin}>
                    <FaUserShield /> Demo Admin
                  </button>
                </div>
              </div>

              <div className="text-center small text-muted">
                Don't have an account?{" "}
                <Link to="/register" className="text-danger fw-semibold text-decoration-none">
                  Sign Up Free
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default Login;