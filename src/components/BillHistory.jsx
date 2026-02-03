import { useEffect, useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

const BillHistory = () => {
  const [sales, setSales] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  
  const fetchSales = async (date = "") => {
    try {
      const url = date ? `/sales?date=${date}` : "/sales";
      const res = await API.get(url);
      setSales(res.data);
    } catch {
      toast.error("Failed to load bill history");
    }
  };

  useEffect(() => {
    fetchSales();
  }, []);

  const handleSearch = () => {
    if (!selectedDate) {
      toast.error("Please select a date");
      return;
    }
    setCurrentPage(1);
    fetchSales(selectedDate);
  };

  const handleClear = () => {
    setSelectedDate("");
    setCurrentPage(1);
    fetchSales();
  };

  const deleteBill = async (id) => {
    if (!window.confirm("Are you sure you want to delete this bill?")) return;

    try {
      await API.delete(`/sales/${id}`);
      toast.success("Bill deleted successfully");
      fetchSales(selectedDate);
    } catch {
      toast.error("Failed to delete bill");
    }
  };

  
  const flattenedSales = sales.flatMap((sale) =>
    sale.items.map((item) => ({
      sale,
      item,
    }))
  );

  const totalPages = Math.ceil(flattenedSales.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = flattenedSales.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);


  return (
    <div className="bill-history-container">
      <h4 className="bill-history-title">Bill History</h4>

      {/* FILTER */}
      <div className="filter-card">
        <div className="row g-2 align-items-end">
          <div className="col-md-4">
            <label className="form-label light-label">Select Date</label>
            <input
              type="date"
              className="form-control light-input"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          <div className="col-md-4">
            <button
              className="btn light-btn-primary me-2 border border-dark"
              onClick={handleSearch}
            >
              Search
            </button>
            <button
              className="btn light-btn-secondary border border-dark"
              onClick={handleClear}
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="bill-table-card">
        <table className="bill-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Product</th>
              <th>Size</th>
              <th>Qty</th>
              <th>Total</th>
              <th>Discount</th>
              <th>Final</th>
              <th>Payment</th>
              <th>Sold By</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {currentData.length === 0 ? (
              <tr>
                <td colSpan="10" className="text-center text-muted">
                  No bills found
                </td>
              </tr>
            ) : (
              currentData.map(({ sale, item }, i) => (
                <tr key={sale._id + i}>
                  <td>{new Date(sale.createdAt).toLocaleDateString()}</td>

                  <td>{item.product ? item.product.name : "Deleted"}</td>

                  <td>{item.product ? item.product.size : "-"}</td>

                  <td>{item.quantity}</td>

                  <td>₹ {sale.totalAmount}</td>

                  <td>₹ {sale.discount || 0}</td>

                  <td className="final-amount">₹ {sale.finalAmount}</td>

                  <td>
                    <span
                      className={`payment-badge ${
                        sale.paymentMode === "cash" ? "cash" : "online"
                      }`}
                    >
                      {sale.paymentMode?.toUpperCase()}
                    </span>
                  </td>

                  <td>{sale.soldBy}</td>

                  <td>
                    <button
                      className="btn btn-sm border border-dark"
                      style={{
                        backgroundColor: "#fee2e2",
                        color: "#7f1d1d",
                      }}
                      onClick={() => deleteBill(sale._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 🔢 NUMBER PAGINATION (CENTER) */}
      {totalPages > 1 && (
        <div className="d-flex justify-content-center mt-4">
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
  );
};

export default BillHistory;
