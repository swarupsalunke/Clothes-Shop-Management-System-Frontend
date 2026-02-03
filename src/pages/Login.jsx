import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../services/api";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/slices/authSlice";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();

const handleLogin = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const res = await API.post("/auth/login", {
      email,
      password,
    });

    dispatch(
      loginSuccess({
        user: res.data.name,
        role: res.data.role,
        token: res.data.token,
      })
    );

  
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", res.data.role);
    localStorage.setItem("name", res.data.name);

    toast.success("Login successful");

    setTimeout(() => {
      navigate("/dashboard");
    }, 800);
  } catch (err) {
    toast.error(
      err.response?.data?.message || "Login failed"
    );
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="login-page">
      <div className="login-card">
        {/* LOGO */}
        <div className="login-logo">
          <img src="src/assets/logo.png" alt="Logo" />
        </div>

        <h4 className="login-title">Clothes Shop</h4>

        <form onSubmit={handleLogin}>
          {/* EMAIL */}
          <label className="login-label">Username</label>
          <div className="login-input-group">
            <FaEnvelope className="login-icon" />
            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* PASSWORD */}
          <label className="login-label">Password</label>
          <div className="login-input-group">
            <FaLock className="login-icon" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span
              className="eye-icon"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* BUTTON */}
          <button
            className="login-btn"
            disabled={loading}
          >
            {loading ? "LOGGING IN..." : "LOGIN"}
          </button>
        </form>

        <p className="register-text">
          Not registered yet?
          <Link to="/register"> Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
