import { useEffect, useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

const OtherExpenses = () => {
  const [expenses, setExpenses] = useState([]);

  /* PAGINATION */
  const itemsPerPage = 8;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(expenses.length / itemsPerPage);
  const pages = Array.from(
    { length: totalPages },
    (_, i) => i + 1
  );

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentExpenses = expenses.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const [form, setForm] = useState({
    title: "",
    amount: "",
  });

  const addedBy = localStorage.getItem("name");

  const fetchExpenses = async () => {
    try {
      const res = await API.get("/expenses");
      setExpenses(res.data);
      setCurrentPage(1); 
    } catch {
      toast.error("Failed to load expenses");
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (Number(form.amount) <= 0) {
      toast.error("Amount must be greater than 0");
      return;
    }

    try {
      await API.post("/expenses", {
        ...form,
        addedBy,
      });
      toast.success("Expense added");
      setForm({ title: "", amount: "" });
      fetchExpenses();
    } catch {
      toast.error("Failed to add expense");
    }
  };

  const deleteExpense = async (id) => {
    if (!window.confirm("Delete this expense?")) return;

    try {
      await API.delete(`/expenses/${id}`);
      toast.success("Expense deleted");
      fetchExpenses();
    } catch {
      toast.error("Failed to delete expense");
    }
  };

  return (
    <div className="expenses-container">
      <h4 className="expenses-title">Other Expenses</h4>

      {/* ADD EXPENSE */}
      <div className="expenses-card">
        <form onSubmit={handleSubmit} className="row g-2">
          <div className="col-md-6">
            <input
              name="title"
              className="form-control light-input"
              placeholder="Expense title / reason"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-3">
            <input
              name="amount"
              type="number"
              className="form-control light-input"
              placeholder="Amount"
              value={form.amount}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-3">
            <button className="btn light-btn-success w-100 border border-dark">
              Add Expense
            </button>
          </div>
        </form>
      </div>

      {/* EXPENSE LIST */}
      <div className="expenses-table-card">
        <table className="expenses-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Title</th>
              <th>Amount</th>
              <th>Added By</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {currentExpenses.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center text-muted">
                  No expenses found
                </td>
              </tr>
            ) : (
              currentExpenses.map((e) => (
                <tr key={e._id}>
                  <td>
                    {new Date(e.createdAt).toLocaleDateString()}
                  </td>
                  <td>{e.title}</td>
                  <td className="expense-amount">
                    ₹ {e.amount}
                  </td>
                  <td>{e.addedBy}</td>
                  <td className="text-center">
                    <button
                      className="btn btn-sm light-btn-danger border border-dark"
                      style={{
                        backgroundColor: "#fee2e2",
                        color: "#7f1d1d",
                      }}
                      onClick={() => deleteExpense(e._id)}
                    >
                      Delete
                    </button>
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

export default OtherExpenses;
