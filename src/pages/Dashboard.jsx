import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import DashboardHome from "../components/DashboardHome";
import TodaySales from "../components/TodaySales";

import Products from "../components/Products";
import Billing from "../components/Billing";
import BillHistory from "../components/BillHistory";
import Workers from "../components/Workers";
import OtherExpenses from "../components/OtherExpenses";
import Attendance from "../components/Attendance";
import AttendanceHistory from "../components/AttendanceHistory";
import Salary from "../components/Salary";

const Dashboard = () => {
  const navigate = useNavigate();

  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [dashboardView, setDashboardView] = useState("home");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token || token === "undefined" || token === "null") {
      localStorage.clear();
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const role = localStorage.getItem("role");

  return (
    <>
      <Navbar />

      <div className="d-flex">
        {/* SIDEBAR */}
        <Sidebar
          role={role}
          setActiveMenu={(menu) => {
            setActiveMenu(menu);

            
            if (menu === "dashboard") {
              setDashboardView("home");
            }
          }}
        />

        {/* MAIN CONTENT */}
        <div className="p-4 w-100">
          {/* ================= DASHBOARD ================= */}
          {activeMenu === "dashboard" && dashboardView === "home" && (
            <DashboardHome
              setActiveMenu={setActiveMenu}
              setDashboardView={setDashboardView}
            />
          )}

          {activeMenu === "dashboard" &&
            dashboardView === "todaySales" && <TodaySales />}

          {/* ================= BILLING ================= */}
          {activeMenu === "billing" &&
            (role === "admin" || role === "cashier") && <Billing />}

          {/* ================= BILL HISTORY ================= */}
          {activeMenu === "billingHistory" &&
            (role === "admin" || role === "cashier") && <BillHistory />}

          {/* ================= PRODUCTS ================= */}
          {activeMenu === "products" && role === "admin" && <Products />}

          {/* ================= WORKERS ================= */}
          {activeMenu === "workers" && role === "admin" && <Workers />}

          {/* ================= ATTENDANCE ================= */}
          {activeMenu === "attendance" && role === "admin" && <Attendance />}

          {activeMenu === "attendanceHistory" &&
            role === "admin" && <AttendanceHistory />}

          {/* ================= SALARY ================= */}
          {activeMenu === "salary" && role === "admin" && <Salary />}

          {/* ================= EXPENSES ================= */}
          {activeMenu === "expenses" &&
            (role === "admin" || role === "cashier") && <OtherExpenses />}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
