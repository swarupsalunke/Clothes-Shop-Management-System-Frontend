import { useEffect, useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

import ProductForm from "./ProductForm";
import ProductList from "./ProductList";

const Products = () => {
  const [products, setProducts] = useState([]);

  const [form, setForm] = useState({
    name: "",
    category: "",
    size: "",
    price: "",
    stock: "",
  });

  const [editId, setEditId] = useState(null);

  /* FETCH PRODUCTS */
  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch {
      toast.error("Failed to load products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  /* ADD / UPDATE */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await API.put(`/products/${editId}`, form);
        toast.success("Product updated successfully");
      } else {
        await API.post("/products", form);
        toast.success("Product added successfully");
      }

      setForm({
        name: "",
        category: "",
        size: "",
        price: "",
        stock: "",
      });

      setEditId(null);
      fetchProducts();
    } catch {
      toast.error("Operation failed");
    }
  };

  /* EDIT */
  const handleEdit = (product) => {
    setEditId(product._id);
    setForm({
      name: product.name,
      category: product.category,
      size: product.size,
      price: product.price,
      stock: product.stock,
    });
  };

  /* DELETE */
  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await API.delete(`/products/${id}`);
      toast.success("Product deleted");
      fetchProducts();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="products-container">
      <h4 className="products-title">Product Management</h4>

      {/* FORM */}
      <ProductForm
        form={form}
        setForm={setForm}
        handleSubmit={handleSubmit}
        editId={editId}
        setEditId={setEditId}
      />

      {/* LIST */}
      <ProductList
        products={products}
        handleEdit={handleEdit}
        deleteProduct={deleteProduct}
      />
    </div>
  );
};

export default Products;
