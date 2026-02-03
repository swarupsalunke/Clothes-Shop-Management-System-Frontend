import { useEffect, useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

const Workers = () => {
  const [workers, setWorkers] = useState([]);
  const [editWorker, setEditWorker] = useState(null);

  const [form, setForm] = useState({
    name: "",
    age: "",
    phone: "",
    accountNumber: "",
    ifscCode: "",
    salary: "",
  });

  /* 🔢 PAGINATION */
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  /* FETCH WORKERS */
  const fetchWorkers = async () => {
    try {
      const res = await API.get("/workers");
      setWorkers(res.data);
    } catch {
      toast.error("Failed to load workers");
    }
  };

  useEffect(() => {
    fetchWorkers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleEdit = (worker) => {
    setEditWorker(worker);
    setForm({
      name: worker.name,
      age: worker.age,
      phone: worker.phone,
      accountNumber: worker.accountNumber,
      ifscCode: worker.ifscCode,
      salary: worker.salary,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (Number(form.age) < 18) {
      toast.error("Age must be 18 or above");
      return;
    }

    if (Number(form.salary) <= 0) {
      toast.error("Salary must be greater than 0");
      return;
    }

    try {
      if (editWorker) {
        await API.put(`/workers/${editWorker._id}`, form);
        toast.success("Worker updated successfully");
      } else {
        await API.post("/workers", form);
        toast.success("Worker added successfully");
      }

      setForm({
        name: "",
        age: "",
        phone: "",
        accountNumber: "",
        ifscCode: "",
        salary: "",
      });

      setEditWorker(null);
      fetchWorkers();
    } catch (err) {
      toast.error(err.response?.data?.message || "Operation failed");
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    try {
      const newStatus =
        currentStatus === "working" ? "left" : "working";
      await API.put(`/workers/${id}/status`, { status: newStatus });
      toast.success("Status updated");
      fetchWorkers();
    } catch {
      toast.error("Failed to update status");
    }
  };

  const deleteWorker = async (id) => {
    if (!window.confirm("Delete this worker?")) return;

    try {
      await API.delete(`/workers/${id}`);
      toast.success("Worker deleted");
      fetchWorkers();
    } catch {
      toast.error("Failed to delete worker");
    }
  };

  
  const totalPages = Math.ceil(workers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = workers.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const pages = Array.from(
    { length: totalPages },
    (_, i) => i + 1
  );

  return (
    <div className="workers-container">
      <h4 className="workers-title">Workers</h4>

      {/* FORM */}
      <div className="workers-card">
        <form onSubmit={handleSubmit} className="row g-2">
          <div className="col-md-3">
            <input
              name="name"
              className="form-control light-input"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-2">
            <input
              name="age"
              type="number"
              className="form-control light-input"
              placeholder="Age (18+)"
              value={form.age}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-2">
            <input
              name="phone"
              className="form-control light-input"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-3">
            <input
              name="accountNumber"
              className="form-control light-input"
              placeholder="Account No"
              value={form.accountNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-2">
            <input
              name="ifscCode"
              className="form-control light-input"
              placeholder="IFSC Code"
              value={form.ifscCode}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-3">
            <input
              name="salary"
              type="number"
              className="form-control light-input"
              placeholder="Salary"
              value={form.salary}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-12 d-flex gap-2 mt-2">
            <button className="btn light-btn-success border border-dark">
              {editWorker ? "Update Worker" : "Add Worker"}
            </button>

            {editWorker && (
              <button
                type="button"
                className="btn light-btn-secondary border border-dark"
                onClick={() => {
                  setEditWorker(null);
                  setForm({
                    name: "",
                    age: "",
                    phone: "",
                    accountNumber: "",
                    ifscCode: "",
                    salary: "",
                  });
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* LIST */}
      <div className="workers-table-card">
        <table className="workers-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Phone</th>
              <th>Account</th>
              <th>IFSC</th>
              <th>Salary</th>
              <th>Status</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {currentData.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center text-muted">
                  No workers found
                </td>
              </tr>
            ) : (
              currentData.map((w) => (
                <tr key={w._id}>
                  <td>{w.name}</td>
                  <td>{w.age}</td>
                  <td>{w.phone}</td>
                  <td>{w.accountNumber}</td>
                  <td>{w.ifscCode}</td>
                  <td>₹ {w.salary}</td>
                  <td>
                    <span
                      className={`status-badge ${w.status === "working" ? "working" : "left"
                        }`}
                    >
                      {w.status}
                    </span>
                  </td>
                  <td className="text-center">
                    <div className="d-flex justify-content-center gap-2">
                      <button
                        className="btn btn-sm border border-dark"
                        style={{ backgroundColor: "#fef9c3", color: "#854d0e" }}
                        onClick={() => handleEdit(w)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm border border-dark"
                        style={{ backgroundColor: "#e5e7eb", color: "#1f2937" }}
                        onClick={() => toggleStatus(w._id, w.status)}
                      >
                        Status
                      </button>

                      <button
                        className="btn btn-sm border border-dark"
                        style={{ backgroundColor: "#fee2e2", color: "#7f1d1d" }}
                        onClick={() => deleteWorker(w._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* 🔢 NUMBER PAGINATION */}
        {totalPages > 1 && (
          <div className="d-flex justify-content-center mt-3">
            <ul className="pagination custom-pagination">
              {pages.map((page) => (
                <li
                  key={page}
                  className={`page-item ${page === currentPage ? "active" : ""
                    }`}
                >
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                </li>
              ))}
            </ul>
          </div>

        )}
      </div>
    </div>
  );
};

export default Workers;
