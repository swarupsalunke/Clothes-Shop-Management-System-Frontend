import { useEffect, useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";
import CartTable from "./CartTable";
import ThermalBill from "./ThermalBill";

const Billing = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [cart, setCart] = useState([]);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const [billDiscount, setBillDiscount] = useState(0);
  const [paymentMode, setPaymentMode] = useState("cash");
  const [lastSale, setLastSale] = useState(null);

  const cashierName = localStorage.getItem("name");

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

  const addToCart = () => {
    if (!selectedProduct || !selectedSize || quantity <= 0) {
      toast.error("Select category, size, product & quantity");
      return;
    }

    const product = products.find((p) => p._id === selectedProduct);
    if (!product) return;

    const exists = cart.find(
      (c) => c.product === product._id && c.size === selectedSize
    );
    if (exists) {
      toast.error("Same product & size already in cart");
      return;
    }

    setCart([
      ...cart,
      {
        product: product._id,
        name: product.name,
        size: selectedSize,
        price: product.price,
        quantity,
        itemDiscount: 0,
      },
    ]);

    setQuantity(1);
    setSelectedProduct("");
    setSelectedSize("");
  };

  const updateQty = (productId, size, newQty) => {
    setCart(
      cart.map((item) =>
        item.product === productId && item.size === size
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  const updateItemDiscount = (productId, size, discount) => {
    setCart(
      cart.map((item) =>
        item.product === productId && item.size === size
          ? { ...item, itemDiscount: discount }
          : item
      )
    );
  };

  const removeItem = (productId, size) => {
    setCart(
      cart.filter(
        (item) =>
          !(item.product === productId && item.size === size)
      )
    );
  };

  const totalAmount = cart.reduce(
    (sum, item) =>
      sum + (item.price - item.itemDiscount) * item.quantity,
    0
  );

  const finalAmount = totalAmount - billDiscount;

  const createBill = async () => {
    if (cart.length === 0) {
      toast.error("Cart is empty");
      return;
    }

    try {
      const res = await API.post("/sales", {
        items: cart.map((c) => ({
          product: c.product,
          quantity: c.quantity,
          itemDiscount: c.itemDiscount,
        })),
        discount: billDiscount,
        paymentMode,
        soldBy: cashierName,
      });

      toast.success("Bill created successfully");
      setLastSale(res.data.sale);

      setTimeout(() => window.print(), 300);

      setCart([]);
      setBillDiscount(0);
      setPaymentMode("cash");
      fetchProducts();
    } catch {
      toast.error("Billing failed");
    }
  };

  return (
    <div className="billing-container">
      <h4 className="billing-title">Billing</h4>

      {/* ADD PRODUCT */}
      <div className="billing-card">
        <div className="row g-2 align-items-end">
          <div className="col-md-3">
            <label className="light-label">Category</label>
            <select
              className="form-select light-input"
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setSelectedSize("");
                setSelectedProduct("");
              }}
            >
              <option value="">Select</option>
              <option value="men">Men</option>
              <option value="women">Women</option>
            </select>
          </div>

          <div className="col-md-3">
            <label className="light-label">Size</label>
            <select
              className="form-select light-input"
              value={selectedSize}
              disabled={!selectedCategory}
              onChange={(e) => {
                setSelectedSize(e.target.value);
                setSelectedProduct("");
              }}
            >
              <option value="">Select</option>
              {[...new Set(
                products
                  .filter((p) => p.category === selectedCategory)
                  .map((p) => p.size)
              )].map((size) => (
                <option key={size}>{size}</option>
              ))}
            </select>
          </div>

          <div className="col-md-4">
            <label className="light-label">Product</label>
            <select
              className="form-select light-input"
              value={selectedProduct}
              disabled={!selectedSize}
              onChange={(e) => setSelectedProduct(e.target.value)}
            >
              <option value="">Select</option>
              {products
                .filter(
                  (p) =>
                    p.category === selectedCategory &&
                    p.size === selectedSize
                )
                .map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.name} (₹{p.price})
                  </option>
                ))}
            </select>
          </div>

          <div className="col-md-2">
            <label className="light-label">Qty</label>
            <input
              type="number"
              className="form-control light-input"
              min="1"
              value={quantity}
              onChange={(e) =>
                setQuantity(Number(e.target.value))
              }
            />
          </div>

          <div className="col-md-2">
            <button
              className="btn light-btn-primary w-100 border border-dark"
              onClick={addToCart}
            >
              Add
            </button>
          </div>
        </div>
      </div>

      <CartTable
        cart={cart}
        updateQty={updateQty}
        updateItemDiscount={updateItemDiscount}
        removeItem={removeItem}
      />

      {/* SUMMARY */}
      <div className="billing-card mt-3">
        <div className="row g-2">
          <div className="col-md-4">
            <label className="light-label">Bill Discount</label>
            <input
              type="number"
              className="form-control light-input"
              value={billDiscount}
              onChange={(e) =>
                setBillDiscount(Number(e.target.value))
              }
            />
          </div>

          <div className="col-md-4">
            <label className="light-label">Payment Mode</label>
            <select
              className="form-select light-input"
              value={paymentMode}
              onChange={(e) =>
                setPaymentMode(e.target.value)
              }
            >
              <option value="cash">Cash</option>
              <option value="upi">UPI</option>
            </select>
          </div>
        </div>

        <hr />

        <h6>Total: ₹ {totalAmount}</h6>
        <h4 className="final-amount">Final: ₹ {finalAmount}</h4>

        <button
          className="btn light-btn-success w-100 mt-2 border border-dark"
          onClick={createBill}
        >
          Create Bill
        </button>
      </div>

      {lastSale && (
        <ThermalBill
          sale={lastSale}
          shop={{ name: "My Clothes Shop" }}
        />
      )}
    </div>
  );
};

export default Billing;
