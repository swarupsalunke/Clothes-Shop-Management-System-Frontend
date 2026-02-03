import { useEffect, useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

const Attendance = () => {
  const [workers, setWorkers] = useState([]);
  const [attendance, setAttendance] = useState([]);


  const itemsPerPage = 8;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(workers.length / itemsPerPage);
  const pages = Array.from(
    { length: totalPages },
    (_, i) => i + 1
  );

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentWorkers = workers.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const fetchData = async () => {
    try {
      const workersRes = await API.get("/workers");
      const attendanceRes = await API.get("/attendance/today");

      setWorkers(workersRes.data);
      setAttendance(attendanceRes.data);
      setCurrentPage(1); 
    } catch {
      toast.error("Failed to load attendance data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getStatus = (workerId) => {
    const record = attendance.find(
      (a) => a.worker?._id === workerId
    );
    return record?.status || "";
  };

  const markAttendance = async (workerId, status) => {
    try {
      await API.post("/attendance", { workerId, status });
      toast.success("Attendance updated");
      fetchData();
    } catch {
      toast.error("Failed to update attendance");
    }
  };

  return (
    <div className="attendance-container">
      <h4 className="attendance-title">
        Worker Attendance <span>(Today)</span>
      </h4>

      <div className="attendance-table-wrapper">
        <table className="attendance-table">
          <thead>
            <tr>
              <th>SR No.</th>
              <th>Name</th>
              <th>Date</th>
              <th className="text-center">Present</th>
              <th className="text-center">Half Day</th>
              <th className="text-center">Absent</th>
            </tr>
          </thead>

          <tbody>
            {currentWorkers.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  className="text-center text-muted"
                >
                  No workers found
                </td>
              </tr>
            ) : (
              currentWorkers.map((w, index) => {
                const status = getStatus(w._id);

                return (
                  <tr key={w._id}>
                    <td>
                      {(currentPage - 1) * itemsPerPage +
                        index +
                        1}
                    </td>
                    <td className="worker-name">{w.name}</td>
                    <td>
                      {new Date().toLocaleDateString()}
                    </td>

                    <td className="text-center">
                      <input
                        type="checkbox"
                        checked={status === "present"}
                        onChange={() =>
                          markAttendance(w._id, "present")
                        }
                        className="attendance-checkbox present"
                      />
                    </td>

                    <td className="text-center">
                      <input
                        type="checkbox"
                        checked={status === "half-day"}
                        onChange={() =>
                          markAttendance(w._id, "half-day")
                        }
                        className="attendance-checkbox half"
                      />
                    </td>

                    <td className="text-center">
                      <input
                        type="checkbox"
                        checked={status === "absent"}
                        onChange={() =>
                          markAttendance(w._id, "absent")
                        }
                        className="attendance-checkbox absent"
                      />
                    </td>
                  </tr>
                );
              })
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

export default Attendance;
