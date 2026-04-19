import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../api";
import "../App.css";

export default function StoreDetail() {
  const { id } = useParams();
  const [store, setStore] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [error, setError] = useState("");
  const [sort, setSort] = useState({ field: "user_name", order: "asc" });
  const navigate = useNavigate();

  useEffect(() => {
    fetchStore();
    fetchRatings();
  }, [id]);

  const fetchStore = async () => {
    try {
      const res = await api.get(`/stores/${id}`);
      setStore(res.data);
      setError("");
    } catch (err) {
      setError("Store not found");
    }
  };

  const fetchRatings = async () => {
    try {
      const res = await api.get(`/stores/${id}/ratings`);
      setRatings(sortData(res.data, sort));
      setError("");
    } catch (err) {
      setError("Unable to load ratings");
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

  if (!store) return <div className="auth-container"><p>Loading...</p></div>;

  return (
    <div className="auth-container">
      <button onClick={() => navigate(-1)} style={{ marginBottom: "20px", width: "auto" }}>← Back</button>
      <h2>{store.name}</h2>
      <p>{store.address}</p>
      <p>Average Rating: ⭐ {Number(store.avgRating).toFixed(1)}</p>
      <p>Owner: {store.owner_name || "Unassigned"}</p>

      {error && <p className="error">{error}</p>}

      <section className="admin-section">
        <h3>Ratings ({ratings.length})</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th onClick={() => handleSort("user_name")} style={{ cursor: "pointer" }}>User {sort.field === "user_name" ? (sort.order === "asc" ? "↑" : "↓") : ""}</th>
                <th onClick={() => handleSort("rating")} style={{ cursor: "pointer" }}>Rating {sort.field === "rating" ? (sort.order === "asc" ? "↑" : "↓") : ""}</th>
              </tr>
            </thead>
            <tbody>
              {ratings.map((rating, index) => (
                <tr key={index}>
                  <td>{rating.user_name}</td>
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