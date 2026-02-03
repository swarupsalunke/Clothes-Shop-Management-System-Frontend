import { useState } from "react";

const ProductList = ({ products, handleEdit, deleteProduct }) => {
  const itemsPerPage = 8;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(products.length / itemsPerPage);

  const pages = Array.from(
    { length: totalPages },
    (_, i) => i + 1
  );

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = products.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="product-list-card">
      <h6 className="product-list-title">Product List</h6>

      <table className="product-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Size</th>
            <th>Price</th>
            <th>Stock</th>
            <th className="text-center" style={{ width: "160px" }}>
              Action
            </th>
          </tr>
        </thead>

        <tbody>
          {currentProducts.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center text-muted">
                No products found
              </td>
            </tr>
          ) : (
            currentProducts.map((p) => (
              <tr key={p._id}>
                <td className="fw-medium">{p.name}</td>
                <td className="text-capitalize">{p.category}</td>
                <td>{p.size || "-"}</td>
                <td>₹ {p.price}</td>

                <td
                  className={
                    p.stock <= 5 ? "low-stock" : "normal-stock"
                  }
                >
                  {p.stock}
                </td>

                <td className="text-center">
                  <div className="d-flex justify-content-center gap-2">
                    <button
                      className="btn btn-sm border border-dark"
                      style={{
                        backgroundColor: "#fef9c3",
                        color: "#7f1d1d",
                      }}
                      onClick={() => handleEdit(p)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-sm border border-dark"
                      style={{
                        backgroundColor: "#fee2e2",
                        color: "#7f1d1d",
                      }}
                      onClick={() => deleteProduct(p._id)}
                    >
                      Delete
                    </button>
                  </div>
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
  );
};

export default ProductList;
