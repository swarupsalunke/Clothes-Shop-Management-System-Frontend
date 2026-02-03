import { useEffect, useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

const TodaySales = () => {
  const [sales, setSales] = useState([]);

  const itemsPerPage = 8;
  const [currentPage, setCurrentPage] = useState(1);

  const today = new Date().toISOString().split("T")[0];

  const totalPages = Math.ceil(sales.length / itemsPerPage);
  const pages = Array.from(
    { length: totalPages },
    (_, i) => i + 1
  );

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentSales = sales.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const fetchTodaySales = async () => {
    try {
      const res = await API.get(`/sales?date=${today}`);
      setSales(res.data);
      setCurrentPage(1);
    } catch {
      toast.error("Failed to load today's sales");
    }
  };

  useEffect(() => {
    fetchTodaySales();
  }, []);

  const deleteBill = async (id) => {
    if (!window.confirm("Delete this bill?")) return;

    try {
      await API.delete(`/sales/${id}`);
      toast.success("Bill deleted");
      fetchTodaySales();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="today-sales-container">
      <h4 className="today-sales-title">Today's Sales</h4>

      <div className="today-sales-table-card">
        <table className="today-sales-table">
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
              <th className="text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {currentSales.length === 0 ? (
              <tr>
                <td colSpan="10" className="text-center text-muted">
                  No sales today
                </td>
              </tr>
            ) : (
              currentSales.flatMap((sale) => {
                const saleTotal = sale.items.reduce(
                  (sum, it) =>
                    sum +
                    it.price * it.quantity -
                    (it.itemDiscount || 0),
                  0
                );

                return sale.items.map((item, i) => {
                  const itemTotal = item.price * item.quantity;
                  const itemDiscount = item.itemDiscount || 0;
                  const beforeBill = itemTotal - itemDiscount;

                  const billShare =
                    saleTotal > 0
                      ? (beforeBill / saleTotal) *
                        (sale.discount || 0)
                      : 0;

                  const final = beforeBill - billShare;

                  return (
                    <tr key={sale._id + i}>
                      <td>
                        {new Date(sale.createdAt).toLocaleDateString()}
                      </td>

                      <td>{item.product?.name || "Deleted"}</td>
                      <td>{item.product?.size || "-"}</td>
                      <td>{item.quantity}</td>

                      <td>₹ {itemTotal}</td>

                      <td>
                        ₹ {(itemDiscount + billShare).toFixed(2)}
                      </td>

                      <td className="final-amount">
                        ₹ {final.toFixed(2)}
                      </td>

                      <td>
                        <span
                          className={`payment-badge ${
                            sale.paymentMode === "cash"
                              ? "cash"
                              : "online"
                          }`}
                        >
                          {sale.paymentMode?.toUpperCase()}
                        </span>
                      </td>

                      <td>{sale.soldBy}</td>

                      <td className="text-center">
                        <button
                          className="btn btn-sm light-btn-danger border border-dark"
                          onClick={() => deleteBill(sale._id)}
                           style={{
                        backgroundColor: "#fee2e2",
                        color: "#7f1d1d",
                      }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                });
              })
            )}
          </tbody>
        </table>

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

export default TodaySales;
