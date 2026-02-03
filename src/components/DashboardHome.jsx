import { useEffect, useState } from "react";
import API from "../services/api";

const DashboardHome = ({ setActiveMenu, setDashboardView }) => {
  const [todaySale, setTodaySale] = useState(0);
  const [todayAttendance, setTodayAttendance] = useState(0);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    const today = new Date().toISOString().split("T")[0];

    // TODAY SALES
    const salesRes = await API.get(`/sales?date=${today}`);
    const total = salesRes.data.reduce(
      (sum, s) => sum + s.totalAmount,
      0
    );
    setTodaySale(total);

    // TODAY ATTENDANCE
    const attRes = await API.get(`/attendance?date=${today}`);
    setTodayAttendance(attRes.data.length);
  };

  return (
    <div className="dashboard-container">
      <h4 className="mb-4 dashboard-title">Dashboard Overview</h4>

      <div className="row g-4">
        {/* TODAY SALE */}
        <div className="col-md-6">
          <div
            className="dashboard-card sale-card"
            onClick={() => setDashboardView("todaySales")}
          >
            <p className="card-label">Today's Sales</p>
            <h2 className="card-value">₹ {todaySale}</h2>
            <span className="card-link">View details →</span>
          </div>
        </div>

        {/* TODAY ATTENDANCE */}
        <div className="col-md-6">
          <div
            className="dashboard-card attendance-card"
            onClick={() => setActiveMenu("attendance")}
          >
            <p className="card-label">Today's Attendance</p>
            <h2 className="card-value"> Workers</h2>
            <span className="card-link">View attendance →</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
