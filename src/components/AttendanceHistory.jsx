import { useEffect, useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

const AttendanceHistory = () => {
  const today = new Date();
  const currentMonth = today.getMonth() + 1;
  const currentYear = today.getFullYear();

  const [workers, setWorkers] = useState([]);
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [attendance, setAttendance] = useState([]);

  const [month, setMonth] = useState(currentMonth);
  const [year, setYear] = useState(currentYear);

  /* 🔢 PAGINATION */
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  
  useEffect(() => {
    const loadWorkers = async () => {
      try {
        const res = await API.get("/workers");
        setWorkers(res.data);
      } catch {
        toast.error("Failed to load workers");
      }
    };
    loadWorkers();
  }, []);

  
  const fetchAttendance = async (worker) => {
    setSelectedWorker(worker);
    setCurrentPage(1);

    try {
      const res = await API.get(
        `/attendance/worker?workerId=${worker._id}&month=${month}&year=${year}`
      );
      setAttendance(res.data);
    } catch {
      toast.error("Failed to load attendance");
    }
  };

 
  const totalPages = Math.ceil(attendance.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = attendance.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const pages = Array.from(
    { length: totalPages },
    (_, i) => i + 1
  );

  
  return (
    <div className="attendance-history-container">
      <h4 className="attendance-history-title">
        Attendance History
      </h4>

      {/* FILTER */}
      <div className="filter-card">
        <div className="row g-2">
          <div className="col-md-3">
            <select
              className="form-select light-select"
              value={month}
              onChange={(e) => {
                setMonth(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              {[...Array(12)].map((_, i) => (
                <option key={i} value={i + 1}>
                  {new Date(0, i).toLocaleString("default", {
                    month: "long",
                  })}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-3">
            <select
              className="form-select light-select"
              value={year}
              onChange={(e) => {
                setYear(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              {Array.from(
                { length: currentYear - 2000 + 1 },
                (_, i) => currentYear - i
              ).map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="row mt-3">
        {/* WORKER LIST */}
        <div className="col-md-4">
          <div className="worker-list-card">
            {workers.map((w) => (
              <div
                key={w._id}
                className={`worker-item ${selectedWorker?._id === w._id ? "active" : ""
                  }`}
                onClick={() => fetchAttendance(w)}
              >
                {w.name}
              </div>
            ))}
          </div>
        </div>

        {/* ATTENDANCE DETAILS */}
        <div className="col-md-8">
          {selectedWorker ? (
            <div className="attendance-detail-card">
              <h6 className="mb-3">
                {selectedWorker.name} – Attendance
              </h6>

              <table className="attendance-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th className="text-center">Present</th>
                    <th className="text-center">Half Day</th>
                    <th className="text-center">Absent</th>
                  </tr>
                </thead>

                <tbody>
                  {currentData.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center text-muted">
                        No attendance found
                      </td>
                    </tr>
                  ) : (
                    currentData.map((a) => (
                      <tr key={a._id}>
                        <td>
                          {new Date(a.date).toLocaleDateString()}
                        </td>

                        <td className="text-center">
                          <input
                            type="checkbox"
                            checked={a.status === "present"}
                            readOnly
                            className="attendance-checkbox present"
                          />
                        </td>

                        <td className="text-center">
                          <input
                            type="checkbox"
                            checked={a.status === "half-day"}
                            readOnly
                            className="attendance-checkbox half"
                          />
                        </td>

                        <td className="text-center">
                          <input
                            type="checkbox"
                            checked={a.status === "absent"}
                            readOnly
                            className="attendance-checkbox absent"
                          />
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
          ) : (
            <div className="empty-state">
              Select a worker to view attendance
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AttendanceHistory;
