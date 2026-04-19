import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import "../App.css";

export default function OwnerDashboard() {
  const [ratings, setRatings] = useState([]);
  const [store, setStore] = useState(null);
  const [error, setError] = useState("");
  const [sort, setSort] = useState({ field: "user_name", order: "asc" });
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    fetchStore();
    fetchRatings();
  }, []);

  const fetchRatings = async () => {
    try {
      const res = await api.get("/owner/ratings");
      setRatings(sortData(res.data, sort));
      setError("");
    } catch (err) {
      setError("Unable to load ratings");
    }
  };

  const fetchStore = async () => {
    try {
      const res = await api.get("/owner/store");
      setStore(res.data);
      setError("");
    } catch (err) {
      setError("Unable to load owner store");
    }
  };

  const sortData = (data, sort) => {
    return data.sort((a, b) => {
      const aVal = a[sort.field]?.toString().toLowerCase() || "";
      const bVal = b[sort.field]?.toString().toLowerCase() || "";
      if (sort.order === "asc") return aVal.localeCompare(bVal);
      return bVal.localeCompare(aVal);
    });
  };

  const handleSort = (field) => {
    const order = sort.field === field && sort.order === "asc" ? "desc" : "asc";
    setSort({ field, order });
    setRatings(sortData([...ratings], { field, order }));
  };

  return (
    <div className="auth-container">
      <h2>Store Owner Dashboard</h2>
      {error && <p className="error">{error}</p>}
      {store ? (
        <>
          <h3>{store.name}</h3>
          <p>{store.address}</p>
          <p>Average Rating: ⭐ {Number(store.avgRating).toFixed(1)}</p>
        </>
      ) : (
        <p>No store assigned</p>
      )}

      <section className="admin-section">
        <h3>Submitted Ratings</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th onClick={() => handleSort("user_name")} style={{ cursor: "pointer" }}>User {sort.field === "user_name" ? (sort.order === "asc" ? "↑" : "↓") : ""}</th>
                <th onClick={() => handleSort("store_name")} style={{ cursor: "pointer" }}>Store {sort.field === "store_name" ? (sort.order === "asc" ? "↑" : "↓") : ""}</th>
                <th onClick={() => handleSort("rating")} style={{ cursor: "pointer" }}>Rating {sort.field === "rating" ? (sort.order === "asc" ? "↑" : "↓") : ""}</th>
              </tr>
            </thead>
            <tbody>
              {ratings.map((rating, index) => (
                <tr key={index}>
                  <td>{rating.user_name}</td>
                  <td>{rating.store_name}</td>
                  <td>{rating.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
