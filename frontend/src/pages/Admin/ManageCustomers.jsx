import { useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import { FaUserFriends, FaUserShield, FaUserCheck, FaSearch } from "react-icons/fa";

function ManageCustomers() {
  const [customers] = useState([
    { id: 1, name: "Admin Manager", email: "admin@foodhub.com", role: "ROLE_ADMIN", ordersCount: 25, status: "Active" },
    { id: 2, name: "John Doe", email: "john@foodhub.com", role: "ROLE_USER", ordersCount: 8, status: "Active" },
    { id: 3, name: "Sarah Smith", email: "sarah@foodhub.com", role: "ROLE_USER", ordersCount: 14, status: "Active" },
    { id: 4, name: "Alex Johnson", email: "alex@foodhub.com", role: "ROLE_USER", ordersCount: 3, status: "Active" }
  ]);

  const [search, setSearch] = useState("");

  const filtered = customers.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <MainLayout>
      <div className="container-fluid container-lg py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold text-dark mb-0 d-flex align-items-center gap-2">
            <FaUserFriends className="text-danger" /> Customer & User Management
          </h2>
          <span className="badge bg-danger fs-6 px-3 py-2">Admin Portal</span>
        </div>

        <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="fw-bold text-dark mb-0">Registered Platform Users ({filtered.length})</h4>

            <div className="input-group" style={{ maxWidth: "260px" }}>
              <span className="input-group-text bg-light border-0"><FaSearch className="text-muted" /></span>
              <input
                type="text"
                className="form-control bg-light border-0 shadow-none"
                placeholder="Search customers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>User ID</th>
                  <th>Full Name</th>
                  <th>Email Address</th>
                  <th>System Role</th>
                  <th>Total Orders</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u) => (
                  <tr key={u.id}>
                    <td className="fw-bold text-dark">#{u.id}</td>
                    <td className="fw-semibold text-dark">{u.name}</td>
                    <td>{u.email}</td>
                    <td>
                      <span className={`badge ${u.role === 'ROLE_ADMIN' ? 'bg-danger' : 'bg-primary'}`}>
                        {u.role === 'ROLE_ADMIN' ? <><FaUserShield className="me-1" /> Admin</> : <><FaUserCheck className="me-1" /> Customer</>}
                      </span>
                    </td>
                    <td className="fw-bold">{u.ordersCount} Orders</td>
                    <td><span className="badge bg-success">Active</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default ManageCustomers;
