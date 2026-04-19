import { useEffect, useState } from "react";
import { api } from "../api";
import "../App.css";

export default function AdminDashboard() {
  const [data, setData] = useState({});
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [storeOwners, setStoreOwners] = useState([]);
  const [userSearch, setUserSearch] = useState("");
  const [storeSearch, setStoreSearch] = useState("");
  const [newUser, setNewUser] = useState({ role: "USER" });
  const [newStore, setNewStore] = useState({});
  const [status, setStatus] = useState("");
  const [userSort, setUserSort] = useState({ field: "name", order: "asc" });
  const [storeSort, setStoreSort] = useState({ field: "name", order: "asc" });

  useEffect(() => {
    fetchDashboard();
    fetchUsers();
    fetchStores();
    fetchStoreOwners();
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [userSearch]);

  useEffect(() => {
    fetchStores();
  }, [storeSearch]);

  const fetchDashboard = async () => {
    try {
      const res = await api.get("/admin/dashboard");
      setData(res.data);
    } catch (err) {
      console.error("Failed to fetch dashboard:", err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await api.get("/admin/users", { params: { search: userSearch } });
      setUsers(sortData(res.data, userSort));
    } catch (err) {
      console.error("Failed to fetch users:", err);
    }
  };

  const fetchStores = async () => {
    try {
      const res = await api.get("/admin/stores", { params: { search: storeSearch } });
      setStores(sortData(res.data, storeSort));
    } catch (err) {
      console.error("Failed to fetch stores:", err);
    }
  };

  const fetchStoreOwners = async () => {
    try {
      const res = await api.get("/admin/users", { params: { role: "STORE_OWNER" } });
      setStoreOwners(res.data);
    } catch (err) {
      console.error("Failed to fetch store owners:", err);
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

  const handleUserSort = (field) => {
    const order = userSort.field === field && userSort.order === "asc" ? "desc" : "asc";
    setUserSort({ field, order });
    setUsers(sortData([...users], { field, order }));
  };

  const handleStoreSort = (field) => {
    const order = storeSort.field === field && storeSort.order === "asc" ? "desc" : "asc";
    setStoreSort({ field, order });
    setStores(sortData([...stores], { field, order }));
  };

  const createUser = async () => {
    if (!newUser.name || !newUser.email || !newUser.password || !newUser.address) {
      setStatus("All fields are required for user creation.");
      return;
    }
    try {
      const res = await api.post("/admin/users", newUser);
      setStatus(res.data.message || "User created successfully.");
      setNewUser({ role: "USER" });
      fetchUsers();
      fetchDashboard(); // Refresh dashboard stats
      fetchStoreOwners(); // Refresh store owners list
    } catch (err) {
      setStatus(err.response?.data?.error || "Failed to create user.");
    }
  };

  const createStore = async () => {
    if (!newStore.name || !newStore.email || !newStore.address || !newStore.owner_id) {
      setStatus("All fields are required for store creation.");
      return;
    }
    try {
      const storeData = { ...newStore, owner_id: parseInt(newStore.owner_id) };
      const res = await api.post("/admin/stores", storeData);
      setStatus(res.data.message || "Store created successfully.");
      setNewStore({});
      fetchStores();
      fetchDashboard(); // Refresh dashboard stats
    } catch (err) {
      setStatus(err.response?.data?.error || "Failed to create store.");
    }
  };

  return (
    <div className="auth-container">
      <h2>Admin Dashboard</h2>
      <p>Total Users: {data.users}</p>
      <p>Total Stores: {data.stores}</p>
      <p>Total Ratings: {data.ratings}</p>

      {status && <p className="success">{status}</p>}

      <section className="admin-section">
        <h3>Create User</h3>
        <input placeholder="name" onChange={e => setNewUser({ ...newUser, name: e.target.value })} value={newUser.name || ""} />
        <input placeholder="email" onChange={e => setNewUser({ ...newUser, email: e.target.value })} value={newUser.email || ""} />
        <input placeholder="address" onChange={e => setNewUser({ ...newUser, address: e.target.value })} value={newUser.address || ""} />
        <input type="password" placeholder="password" onChange={e => setNewUser({ ...newUser, password: e.target.value })} value={newUser.password || ""} />
        <select value={newUser.role} onChange={e => setNewUser({ ...newUser, role: e.target.value })}>
          <option value="USER">Normal User</option>
          <option value="ADMIN">Admin</option>
          <option value="STORE_OWNER">Store Owner</option>
        </select>
        <button onClick={createUser}>Create User</button>
      </section>

      <section className="admin-section">
        <h3>Create Store</h3>
        <input placeholder="store name" onChange={e => setNewStore({ ...newStore, name: e.target.value })} value={newStore.name || ""} />
        <input placeholder="email" onChange={e => setNewStore({ ...newStore, email: e.target.value })} value={newStore.email || ""} />
        <input placeholder="address" onChange={e => setNewStore({ ...newStore, address: e.target.value })} value={newStore.address || ""} />
        <select value={newStore.owner_id || ""} onChange={e => setNewStore({ ...newStore, owner_id: e.target.value })}>
          <option value="">Select Store Owner</option>
          {storeOwners.map(owner => (
            <option key={owner.id} value={owner.id}>{owner.name} ({owner.email})</option>
          ))}
        </select>
        <button onClick={createStore}>Create Store</button>
      </section>

      <section className="admin-section">
        <h3>Users</h3>
        <input placeholder="Search users" value={userSearch} onChange={e => setUserSearch(e.target.value)} />
        <button onClick={fetchUsers}>Search</button>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th onClick={() => handleUserSort("name")} style={{ cursor: "pointer" }}>Name {userSort.field === "name" ? (userSort.order === "asc" ? "↑" : "↓") : ""}</th>
                <th onClick={() => handleUserSort("email")} style={{ cursor: "pointer" }}>Email {userSort.field === "email" ? (userSort.order === "asc" ? "↑" : "↓") : ""}</th>
                <th onClick={() => handleUserSort("address")} style={{ cursor: "pointer" }}>Address {userSort.field === "address" ? (userSort.order === "asc" ? "↑" : "↓") : ""}</th>
                <th onClick={() => handleUserSort("role")} style={{ cursor: "pointer" }}>Role {userSort.field === "role" ? (userSort.order === "asc" ? "↑" : "↓") : ""}</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.address}</td>
                  <td>{user.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="admin-section">
        <h3>Stores</h3>
        <input placeholder="Search stores" value={storeSearch} onChange={e => setStoreSearch(e.target.value)} />
        <button onClick={fetchStores}>Search</button>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th onClick={() => handleStoreSort("name")} style={{ cursor: "pointer" }}>Name {storeSort.field === "name" ? (storeSort.order === "asc" ? "↑" : "↓") : ""}</th>
                <th onClick={() => handleStoreSort("email")} style={{ cursor: "pointer" }}>Email {storeSort.field === "email" ? (storeSort.order === "asc" ? "↑" : "↓") : ""}</th>
                <th onClick={() => handleStoreSort("address")} style={{ cursor: "pointer" }}>Address {storeSort.field === "address" ? (storeSort.order === "asc" ? "↑" : "↓") : ""}</th>
                <th onClick={() => handleStoreSort("avgRating")} style={{ cursor: "pointer" }}>Rating {storeSort.field === "avgRating" ? (storeSort.order === "asc" ? "↑" : "↓") : ""}</th>
                <th onClick={() => handleStoreSort("owner_name")} style={{ cursor: "pointer" }}>Owner {storeSort.field === "owner_name" ? (storeSort.order === "asc" ? "↑" : "↓") : ""}</th>
              </tr>
            </thead>
            <tbody>
              {stores.map(store => (
                <tr key={store.id}>
                  <td>{store.name}</td>
                  <td>{store.email}</td>
                  <td>{store.address}</td>
                  <td>{Number(store.avgRating).toFixed(1)}</td>
                  <td>{store.owner_name || "Unassigned"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
