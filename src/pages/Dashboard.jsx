import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Dashboard() {
  const navigate = useNavigate();
  const [logins, setLogins] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchLogins = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/logins");
      // support either res.data or res.data.data
      const data = res.data && res.data.data ? res.data.data : res.data;
      setLogins(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || "Failed to fetch login data");
      setLogins([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogins();
  }, []);

  const handleLogout = () => navigate("/");

  const total = logins.length;
  const activeCount = logins.filter((l) => l.status === "Active").length;
  const inactiveCount = total - activeCount;

  return (
    <div className="container py-4">
      <nav className="navbar navbar-expand-lg navbar-light bg-light rounded shadow-sm mb-4">
        <div className="container-fluid px-3">
          <span className="navbar-brand mb-0 h1">Login Dashboard</span>
          <div className="d-flex align-items-center">
            <button className="btn btn-outline-primary me-2" type="button" onClick={() => fetchLogins()}>
              Refresh
            </button>
            <button className="btn btn-outline-danger" type="button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="row g-4">
        <div className="col-12 col-lg-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title">Overview</h5>
              <p className="card-text">Quick summary of recent login activity.</p>
              <ul className="list-group list-group-flush">
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  Total logins
                  <span className="badge bg-primary rounded-pill">{total}</span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  Active users
                  <span className="badge bg-success rounded-pill">{activeCount}</span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  Inactive users
                  <span className="badge bg-secondary rounded-pill">{inactiveCount}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="card-title mb-0">Login Detail Table</h5>
                {loading && <div className="text-muted small">Loading...</div>}
              </div>

              {error && <div className="alert alert-danger">{error}</div>}

              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th scope="col">User</th>
                      <th scope="col">Email</th>
                      <th scope="col">Last Login</th>
                      <th scope="col">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {logins.length === 0 && !loading ? (
                      <tr>
                        <td colSpan={4} className="text-center text-muted py-4">
                          No records found
                        </td>
                      </tr>
                    ) : (
                      logins.map((login) => (
                        <tr key={login.id || login.email}>
                          <td>{login.user || login.name || "-"}</td>
                          <td>{login.email || "-"}</td>
                          <td>{login.lastLogin || login.last_login || "-"}</td>
                          <td>
                            <span className={`badge ${
                              login.status === "Active" ? "bg-success" : "bg-secondary"
                            }`}>{login.status || "-"}</span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;