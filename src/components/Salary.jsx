import { useEffect, useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";
import SalaryHistory from "./SalaryHistory";

const Salary = () => {
  const today = new Date();

  const [workers, setWorkers] = useState([]);
  const [workerId, setWorkerId] = useState("");
  const [month, setMonth] = useState(today.getMonth() + 1);
  const [year, setYear] = useState(today.getFullYear());

  const [data, setData] = useState(null);
  const [paymentMode, setPaymentMode] = useState("");
  const [showHistory, setShowHistory] = useState(false);

  /* LOAD WORKERS */
  useEffect(() => {
    API.get("/workers")
      .then((res) => setWorkers(res.data))
      .catch(() => toast.error("Failed to load workers"));
  }, []);

  /* CALCULATE SALARY */
  const calculate = async () => {
    if (!workerId) {
      toast.error("Select worker");
      return;
    }

    try {
      const res = await API.get(
        `/salary/calculate?workerId=${workerId}&month=${month}&year=${year}`
      );
      setData(res.data);
      setPaymentMode("");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to calculate salary"
      );
    }
  };

  /* MARK AS PAID */
  const markAsPaid = async () => {
    if (!paymentMode) {
      toast.error("Select payment mode");
      return;
    }

    try {
      await API.put(`/salary/pay/${data.paymentId}`, {
        paymentMode,
      });

      toast.success("Salary marked as paid");

      const res = await API.get(
        `/salary/calculate?workerId=${workerId}&month=${month}&year=${year}`
      );
      setData(res.data);
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to mark salary as paid"
      );
    }
  };

  return (
    <div className="salary-container">
      {/* HEADER */}
      <div className="salary-header">
        <h4 className="salary-title">Salary Calculation</h4>

        <button
          className="btn light-btn-secondary border border-dark"
          onClick={() => setShowHistory(!showHistory)}
        >
          {showHistory ? "Hide Salary History" : "Salary History"}
        </button>
      </div>

      {/* HISTORY */}
      {showHistory && <SalaryHistory />}

      {/* FILTER */}
      <div className="salary-card">
        <div className="row g-2 align-items-end">
          <div className="col-md-4">
            <label className="light-label">Worker</label>
            <select
              className="form-select light-input"
              value={workerId}
              onChange={(e) => setWorkerId(e.target.value)}
            >
              <option value="">Select Worker</option>
              {workers.map((w) => (
                <option key={w._id} value={w._id}>
                  {w.name}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-2">
            <label className="light-label">Month</label>
            <select
              className="form-select light-input"
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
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

          <div className="col-md-2">
            <label className="light-label">Year</label>
            <select
              className="form-select light-input"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
            >
              {Array.from(
                { length: today.getFullYear() - 2000 + 1 },
                (_, i) => today.getFullYear() - i
              ).map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-2">
            <button
              className="btn light-btn-success w-100 border border-dark"
              onClick={calculate}
            >
              Calculate
            </button>
          </div>
        </div>
      </div>

      {/* SUMMARY */}
      {data && (
        <div className="salary-summary-card">
          <div className="summary-header">
            <h6>Salary Summary</h6>

            <span
              className={`salary-badge ${
                data.status === "paid" ? "paid" : "pending"
              }`}
            >
              {data.status.toUpperCase()}
            </span>
          </div>

          <div className="row text-center mb-3">
            <div className="col">
              <small className="text-muted">Present</small>
              <h6 className="text-success">{data.present}</h6>
            </div>
            <div className="col">
              <small className="text-muted">Half Day</small>
              <h6 className="text-warning">{data.halfDay}</h6>
            </div>
            <div className="col">
              <small className="text-muted">Absent</small>
              <h6 className="text-danger">{data.absent}</h6>
            </div>
          </div>

          <hr />

          <div className="d-flex justify-content-between mb-2">
            <span>Total Salary</span>
            <strong className="final-amount">
              ₹ {data.salary}
            </strong>
          </div>

          {data.status === "paid" ? (
            <div className="text-muted">
              <div>
                Paid On:{" "}
                {new Date(data.paidOn).toLocaleDateString()}
              </div>
              <div>Mode: {data.paymentMode}</div>
            </div>
          ) : (
            <>
              <select
                className="form-select light-input mb-2"
                value={paymentMode}
                onChange={(e) =>
                  setPaymentMode(e.target.value)
                }
              >
                <option value="">Select Payment Mode</option>
                <option value="cash">Cash</option>
                <option value="upi">UPI</option>
                <option value="bank">Bank</option>
              </select>

              <button
                className="btn light-btn-success w-100 border border-dark"
                onClick={markAsPaid}
              >
                Mark as Paid
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Salary;
