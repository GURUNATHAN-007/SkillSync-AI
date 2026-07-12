import "./Login.css";
import { useState } from "react";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaShieldAlt,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { loginUser } from "../../services/auth";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await loginUser(formData);

      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);

      toast.success("Login Successful");
      navigate("/dashboard");
    } catch (err) {
      toast.error("Invalid Email or Password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-glow glow-one"></div>
      <div className="auth-glow glow-two"></div>

      <div className="auth-card">
        <section className="auth-form-panel">
          <div className="brand-line">
            <div className="brand-mark">
              <FaShieldAlt />
            </div>
            <span>SkillSync AI</span>
          </div>

          <h1>
            Sign <span>in</span>
          </h1>

          <p className="auth-subtitle">
            Access your AI-powered career dashboard.
          </p>

          <p className="create-account">
            Don&apos;t have an account? <span>Create now</span>
          </p>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="field-box">
              <FaEnvelope className="field-icon" />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field-box">
              <FaLock className="field-icon" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            <div className="form-options">
              <label>
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={() => setRemember(!remember)}
                />
                Remember me
              </label>

              <button type="button">Forgot password?</button>
            </div>

            <button type="submit" className="signin-btn" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="divider">
            <span></span>
            <p>or</p>
            <span></span>
          </div>

          <button className="google-btn">
            <FaGoogle />
            Continue with Google
          </button>
        </section>

        <section className="auth-visual-panel">
          <div className="visual-grid"></div>
          <div className="orb orb-one"></div>
          <div className="orb orb-two"></div>

          <div className="holo-ring ring-one"></div>
          <div className="holo-ring ring-two"></div>
          <div className="holo-ring ring-three"></div>

          <div className="cyber-shield">
            <div className="shield-cut"></div>
          </div>

          <div className="visual-copy">
            <h2>AI Career Security</h2>
            <p>
              Resume, jobs, ATS insights, coding practice and interview progress
              protected in one smart workspace.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}