const ProductForm = ({
  form,
  setForm,
  handleSubmit,
  editId,
  setEditId,
}) => {
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const cancelEdit = () => {
    setForm({
      name: "",
      category: "",
      size: "",
      price: "",
      stock: "",
    });
    setEditId(null);
  };

  return (
    <div className="product-form-card">
      <h6 className="product-form-title">
        {editId ? "Update Product" : "Add Product"}
      </h6>

      <form onSubmit={handleSubmit} className="row g-2">
        <div className="col-md-3">
          <input
            name="name"
            className="form-control light-input"
            placeholder="Product name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-2">
          <select
            className="form-select light-input"
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Category</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
          </select>
        </div>

        <div className="col-md-1">
          <select
            className="form-select light-input"
            name="size"
            value={form.size}
            onChange={handleChange}
            required
          >
            <option value="">Size</option>
            <option value="S">S</option>
            <option value="M">M</option>
            <option value="L">L</option>
            <option value="XL">XL</option>
          </select>
        </div>

        <div className="col-md-2">
          <input
            name="price"
            type="number"
            className="form-control light-input"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-2">
          <input
            name="stock"
            type="number"
            className="form-control light-input"
            placeholder="Stock"
            value={form.stock}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-2 d-flex gap-2">
          <button className="btn light-btn-success w-100 border border-dark">
            {editId ? "Update" : "Add"}
          </button>

          {editId && (
            <button
              type="button"
              className="btn light-btn-secondary w-100 border border-dark"
              onClick={cancelEdit}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
