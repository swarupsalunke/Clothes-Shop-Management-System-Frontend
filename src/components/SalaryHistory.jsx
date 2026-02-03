import { useEffect, useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

const SalaryHistory = () => {
  const [workers, setWorkers] = useState([]);
  const [history, setHistory] = useState([]);

  /* PAGINATION */
  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(history.length / itemsPerPage);
  const pages = Array.from(
    { length: totalPages },
    (_, i) => i + 1
  );

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentHistory = history.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  useEffect(() => {
    API.get("/workers")
      .then((res) => setWorkers(res.data))
      .catch(() => toast.error("Failed to load workers"));
  }, []);

  const fetchHistory = async (id) => {
    if (!id) {
      setHistory([]);
      setCurrentPage(1);
      return;
    }

    try {
      const res = await API.get(
        `/salary/history?workerId=${id}`
      );
      setHistory(res.data);
      setCurrentPage(1); 
    } catch {
      toast.error("Failed to load salary history");
    }
  };

  return (
    <div className="salary-history-container">
      <h6 className="salary-history-title">
        Salary History
      </h6>

      <select
        className="form-select light-input mb-3"
        onChange={(e) => fetchHistory(e.target.value)}
      >
        <option value="">Select Worker</option>
        {workers.map((w) => (
          <option key={w._id} value={w._id}>
            {w.name}
          </option>
        ))}
      </select>

      <div className="salary-history-table-card">
        <table className="salary-history-table">
          <thead>
            <tr>
              <th>Month</th>
              <th>Year</th>
              <th>Salary</th>
              <th>Status</th>
              <th>Paid On</th>
            </tr>
          </thead>

          <tbody>
            {currentHistory.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="text-center text-muted"
                >
                  No salary records
                </td>
              </tr>
            ) : (
              currentHistory.map((h) => (
                <tr key={h._id}>
                  <td>
                    {new Date(
                      0,
                      h.month - 1
                    ).toLocaleString("default", {
                      month: "long",
                    })}
                  </td>
                  <td>{h.year}</td>
                  <td className="fw-medium">
                    ₹ {h.salary}
                  </td>
                  <td>
                    <span
                      className={`salary-badge ${
                        h.status === "paid"
                          ? "paid"
                          : "pending"
                      }`}
                    >
                      {h.status.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    {h.paidOn
                      ? new Date(
                          h.paidOn
                        ).toLocaleDateString()
                      : "-"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="d-flex justify-content-center mt-3">
            <ul className="pagination custom-pagination">
              {pages.map((page) => (
                <li
                  key={page}
                  className={`page-item ${
                    page === currentPage ? "active" : ""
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

export default SalaryHistory;
