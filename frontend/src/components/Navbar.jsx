import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = token ? JSON.parse(localStorage.getItem("user") || "null") : null;

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">Store Rating</div>
      <div className="navbar-links">
        {token ? (
          <>
            <Link to="/stores">Stores</Link>
            <Link to="/profile">Profile</Link>
            {user?.role === "ADMIN" && <Link to="/admin">Admin</Link>}
            {user?.role === "STORE_OWNER" && <Link to="/owner">Owner</Link>}
            <button className="link-button" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}
