import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CaretRightIcon,
  EyeIcon,
  EyeSlashIcon,
  HouseIcon,
} from "@phosphor-icons/react";
import authService from "../../api/authService";

export default function SignUp() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [name, setName] = useState("");         
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!name) {
      setMessage("Name is required");
      return;
    }
    
    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }
    
    if (!acceptTerms) {
      setMessage("Please accept the terms and conditions");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      
      await authService.register(name, email, password);
      setMessage("Account created successfully! Please login.");
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setAcceptTerms(false);
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (error) {
      setMessage(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="bg-[url(/images/shopHero.jpg)] bg-cover bg-center">
        <div className="bg-dark bg-opacity-50 text-white w-100">
          <div className="py-3 px-3 d-flex align-items-center gap-3 fs-5 container m-auto">
            <HouseIcon /> Account <CaretRightIcon /> Signup
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-center align-items-center bg-light py-5">
        <div className="w-100" style={{ maxWidth: "500px" }}>
          <div className="bg-white shadow-sm rounded-4 p-4 p-md-5">
            <h2 className="fs-2 fw-semibold text-center mb-4">Create Account</h2>
            
            {message && (
              <div className={`alert ${message.includes("successfully") ? "alert-success" : "alert-danger"} small mb-3`}>
                {message}
              </div>
            )}
            
            <form onSubmit={handleSubmit}>
              {/* Name Field */}
              <div className="mb-4">
                <label className="form-label fw-semibold">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="form-control rounded-pill py-3 px-4"
                  required
                />
              </div>

              {/* Email Field */}
              <div className="mb-4">
                <label className="form-label fw-semibold">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="form-control rounded-pill py-3 px-4"
                  required
                />
              </div>

              {/* Password Field */}
              <div className="mb-4">
                <label className="form-label fw-semibold">Password</label>
                <div className="position-relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="form-control rounded-pill py-3 px-4 pe-5"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="position-absolute top-50 translate-middle-y end-0 me-3 bg-transparent border-0 text-secondary"
                  >
                    {showPassword ? <EyeSlashIcon size={20} /> : <EyeIcon size={20} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password Field */}
              <div className="mb-4">
                <label className="form-label fw-semibold">Confirm Password</label>
                <div className="position-relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your password"
                    className="form-control rounded-pill py-3 px-4 pe-5"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="position-absolute top-50 translate-middle-y end-0 me-3 bg-transparent border-0 text-secondary"
                  >
                    {showConfirmPassword ? <EyeSlashIcon size={20} /> : <EyeIcon size={20} />}
                  </button>
                </div>
              </div>

              {/* Terms & Conditions Checkbox */}
              <div className="mb-4">
                <div className="form-check">
                  <input
                    type="checkbox"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    className="form-check-input"
                    id="terms"
                    required
                  />
                  <label className="form-check-label small" htmlFor="terms">
                    Accept all terms & Conditions
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="btn btn-success w-100 py-3 rounded-pill fw-medium"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>

              {/* Login Link */}
              <p className="text-center mt-3 small text-secondary mb-0">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-success fw-medium text-decoration-none"
                >
                  Login
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}