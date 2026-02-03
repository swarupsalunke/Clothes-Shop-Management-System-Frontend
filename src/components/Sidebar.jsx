import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import {
  FaTachometerAlt,
  FaFileInvoiceDollar,
  FaHistory,
  FaBox,
  FaUsers,
  FaCalendarCheck,
  FaMoneyBillWave,
  FaWallet,
  FaClipboardList,
} from "react-icons/fa";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";


const Sidebar = ({ activeMenu, setActiveMenu, setDashboardView }) => {
  const [showHistory, setShowHistory] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [hovered, setHovered] = useState(null);

   const name = localStorage.getItem("name");

  const role = useSelector((state) => state.auth.role);

 
  useEffect(() => {
    if (
      activeMenu === "billingHistory" ||
      activeMenu === "attendanceHistory"
    ) {
      setShowHistory(true);
    }
  }, [activeMenu]);

  
  const menuStyle = (menu) => {
    if (activeMenu === menu) {
      return {
        borderLeft: "4px solid #212529", 
        borderRadius: "6px",
      };
    }

    if (hovered === menu) {
      return {
        borderLeft: "4px solid #adb5bd",
        borderRadius: "6px",
      };
    }

    return {
      borderLeft: "4px solid transparent",
      borderRadius: "6px",
    };
  };

  return (
    <div className={`sidebar-container ${collapsed ? "collapsed" : ""}`}>
      {/* HEADER */}
      <div className="sidebar-header">
        {!collapsed && <div className="sidebar-title"> {name}</div>}
        <button
          className="collapse-btn"
          onClick={() => setCollapsed(!collapsed)}
        >
          <MdKeyboardDoubleArrowRight />
        </button>
      </div>

      {/* DASHBOARD */}
      <button
        className="sidebar-btn"
        style={menuStyle("dashboard")}
        onMouseEnter={() => setHovered("dashboard")}
        onMouseLeave={() => setHovered(null)}
        onClick={() => {
          setActiveMenu("dashboard");
          setDashboardView("home");
        }}
      >
        <FaTachometerAlt className="sidebar-icon" />
        {!collapsed && <span>Dashboard</span>}
      </button>

      {/* BILLING */}
      <button
        className="sidebar-btn"
        style={menuStyle("billing")}
        onMouseEnter={() => setHovered("billing")}
        onMouseLeave={() => setHovered(null)}
        onClick={() => setActiveMenu("billing")}
      >
        <FaFileInvoiceDollar className="sidebar-icon" />
        {!collapsed && <span>Billing</span>}
      </button>

      {/* HISTORY */}
      <button
        className="sidebar-btn"
        onClick={() => setShowHistory(!showHistory)}
      >
        <FaHistory className="sidebar-icon" />
        {!collapsed && <span>History</span>}
      </button>

      {/* HISTORY SUBMENU */}
      {showHistory && (
        <div className={`sidebar-submenu ${collapsed ? "collapsed" : ""}`}>
          <button
            className="sidebar-sub-btn"
            style={menuStyle("billingHistory")}
            onMouseEnter={() => setHovered("billingHistory")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setActiveMenu("billingHistory")}
          >
            <FaClipboardList className="sidebar-icon" />
            {!collapsed && <span>Billing History</span>}
          </button>

          {role === "admin" && (
            <button
              className="sidebar-sub-btn"
              style={menuStyle("attendanceHistory")}
              onMouseEnter={() => setHovered("attendanceHistory")}
              onMouseLeave={() => setHovered(null)}
              onClick={() => setActiveMenu("attendanceHistory")}
            >
              <FaCalendarCheck className="sidebar-icon" />
              {!collapsed && <span>Attendance History</span>}
            </button>
          )}
        </div>
      )}

      {/* ADMIN ONLY */}
      {role === "admin" && (
        <>
          <button
            className="sidebar-btn"
            style={menuStyle("products")}
            onMouseEnter={() => setHovered("products")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setActiveMenu("products")}
          >
            <FaBox className="sidebar-icon" />
            {!collapsed && <span>Product Management</span>}
          </button>

          <button
            className="sidebar-btn"
            style={menuStyle("workers")}
            onMouseEnter={() => setHovered("workers")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setActiveMenu("workers")}
          >
            <FaUsers className="sidebar-icon" />
            {!collapsed && <span>Workers</span>}
          </button>

          <button
            className="sidebar-btn"
            style={menuStyle("attendance")}
            onMouseEnter={() => setHovered("attendance")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setActiveMenu("attendance")}
          >
            <FaCalendarCheck className="sidebar-icon" />
            {!collapsed && <span>Attendance</span>}
          </button>

          <button
            className="sidebar-btn"
            style={menuStyle("salary")}
            onMouseEnter={() => setHovered("salary")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setActiveMenu("salary")}
          >
            <FaMoneyBillWave className="sidebar-icon" />
            {!collapsed && <span>Salary</span>}
          </button>
        </>
      )}

      {/* EXPENSES */}
      <button
        className="sidebar-btn"
        style={menuStyle("expenses")}
        onMouseEnter={() => setHovered("expenses")}
        onMouseLeave={() => setHovered(null)}
        onClick={() => setActiveMenu("expenses")}
      >
        <FaWallet className="sidebar-icon" />
        {!collapsed && <span>Other Expenses</span>}
      </button>
    </div>
  );
};

export default Sidebar;
