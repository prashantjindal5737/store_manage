import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import { validateEmail, validatePassword, validateName, validateAddress } from "../utils/validation";

export default function Signup() {
  const [form, setForm] = useState({});
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    if (!validateName(form.name || "")) newErrors.name = "Name must be 20-60 characters";
    if (!validateEmail(form.email || "")) newErrors.email = "Invalid email format";
    if (!validateAddress(form.address || "")) newErrors.address = "Address must be max 400 characters";
    if (!validatePassword(form.password || "")) newErrors.password = "Password must be 8-16 chars, include uppercase and special char";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submit = async () => {
    if (!validateForm()) return;
    try {
      await api.post("/auth/signup", form);
      setMessage("Signup successful. Please login.");
      setError("");
      setTimeout(() => navigate("/"), 1000);
    } catch (err) {
      setError(err.response?.data || "Signup failed");
      setMessage("");
    }
  };

  return (
    <div className="auth-container">
      <h2>Signup</h2>
      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}

      <input
        placeholder="name"
        onChange={e => setForm({ ...form, name: e.target.value })}
        className={errors.name ? "error-input" : ""}
      />
      {errors.name && <p className="field-error">{errors.name}</p>}

      <input
        placeholder="email"
        onChange={e => setForm({ ...form, email: e.target.value })}
        className={errors.email ? "error-input" : ""}
      />
      {errors.email && <p className="field-error">{errors.email}</p>}

      <input
        placeholder="address"
        onChange={e => setForm({ ...form, address: e.target.value })}
        className={errors.address ? "error-input" : ""}
      />
      {errors.address && <p className="field-error">{errors.address}</p>}

      <input
        type="password"
        placeholder="password"
        onChange={e => setForm({ ...form, password: e.target.value })}
        className={errors.password ? "error-input" : ""}
      />
      {errors.password && <p className="field-error">{errors.password}</p>}

      <button onClick={submit}>Signup</button>
      <p>
        Already have an account? <Link to="/">Login</Link>
      </p>
    </div>
  );
}
