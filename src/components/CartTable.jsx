const CartTable = ({ cart, updateQty, removeItem }) => {
  return (
    <div className="cart-card">
      <h6 className="cart-title">Cart</h6>

      <table className="cart-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Size</th>
            <th className="text-center">Qty</th>
            <th>Price</th>
            <th>Total</th>
            <th className="text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          {cart.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center text-muted">
                Cart is empty
              </td>
            </tr>
          ) : (
            cart.map((item) => (
              <tr key={item.product + item.size}>
                <td className="fw-medium">{item.name}</td>
                <td>{item.size}</td>
                <td className="text-center">{item.quantity}</td>
                <td>₹ {item.price}</td>
                <td className="fw-medium">
                  ₹ {item.price * item.quantity}
                </td>
                <td className="text-center">
                  <button
                    className="qty-btn"
                    onClick={() =>
                      updateQty(
                        item.product,
                        item.size,
                        item.quantity + 1
                      )
                    }
                  >
                    +
                  </button>

                  <button
                    className="qty-btn"
                    disabled={item.quantity === 1}
                    onClick={() =>
                      updateQty(
                        item.product,
                        item.size,
                        item.quantity - 1
                      )
                    }
                  >
                    −
                  </button>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      removeItem(item.product, item.size)
                    }
                  >
                    ×
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CartTable;
