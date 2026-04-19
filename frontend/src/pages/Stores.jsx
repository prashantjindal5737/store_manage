import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../api";
import "../App.css";

export default function Stores() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    if (!user) return navigate("/");
    fetchStores();
  }, [search]);

  const fetchStores = async () => {
    try {
      const res = await api.get("/stores", {
        params: { search, userId: user?.id },
      });
      setStores(res.data);
      setError("");
    } catch (err) {
      setError("Unable to load stores");
    }
  };

  const rate = async (storeId, rating) => {
    try {
      await api.post("/ratings", {
        user_id: user.id,
        store_id: storeId,
        rating,
      });
      fetchStores();
    } catch (err) {
      setError("Unable to save rating");
    }
  };

  return (
    <div className="auth-container">
      <h2>Store Listings</h2>
      <input placeholder="Search by name or address" value={search} onChange={e => setSearch(e.target.value)} />
      {error && <p className="error">{error}</p>}
      <div className="grid">
        {stores.map(s => (
          <div className="card" key={s.id}>
            <h3>
              <Link to={`/stores/${s.id}`} style={{ color: "#38bdf8", textDecoration: "none" }}>
                {s.name}
              </Link>
            </h3>
            <p>{s.address}</p>
            <p>Overall Rating: ⭐ {Number(s.avgRating).toFixed(1)}</p>
            <p>Your Rating: {s.userRating || "Not rated"}</p>
            <div>
              {[1, 2, 3, 4, 5].map(n => (
                <button key={n} onClick={() => rate(s.id, n)}>
                  {n}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
