import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../redux/slices/authSlice";
import { IoLogOut } from "react-icons/io5";
import { FcApproval } from "react-icons/fc";


const Navbar = () => {
  const navigate = useNavigate();
  const name = localStorage.getItem("name");
  const role = localStorage.getItem("role");
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="top-navbar">
      <div className="navbar-left">
        
        <span className="navbar-title">Clothes Shop</span>
      </div>

      <div className="navbar-right">
        <span className="user-info">
          {name} <span className="user-role">[{role}]</span>
          <FcApproval />
        </span>

        {/* Logout Icon with Tooltip */}
        <div className="logout-wrapper" onClick={handleLogout}>
          <IoLogOut className="logout-icon" />
          <span className="tooltip">Logout</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
