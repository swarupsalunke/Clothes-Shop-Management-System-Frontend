const ThermalBill = ({ sale, shop }) => {
  if (!sale) return null;

  return (
    <div id="thermal-bill">
      <div className="tb-center">
        <div className="tb-title">{shop.name}</div>
        <div className="tb-sub">{shop.address}</div>
      </div>

      <div className="tb-divider" />

      <div className="tb-meta">
        <div>Bill No: {sale._id.slice(-6)}</div>
        <div>
          Date: {new Date(sale.createdAt).toLocaleDateString()}
        </div>
        <div>
          Time: {new Date(sale.createdAt).toLocaleTimeString()}
        </div>
      </div>

      <div className="tb-divider" />

      {/* ITEMS */}
      {sale.items.map((item, i) => (
        <div className="tb-row" key={i}>
          <span className="tb-item">
            {item.product?.name} ({item.product?.size}) x
            {item.quantity}
          </span>
          <span>
            ₹{" "}
            {(item.price -
              (item.itemDiscount || 0)) *
              item.quantity}
          </span>
        </div>
      ))}

      <div className="tb-divider" />

      <div className="tb-row">
        <span>Total</span>
        <span>₹ {sale.totalAmount}</span>
      </div>

      <div className="tb-row">
        <span>Discount</span>
        <span>₹ {sale.discount || 0}</span>
      </div>

      <div className="tb-divider" />

      <div className="tb-row tb-bold">
        <span>Payable</span>
        <span>₹ {sale.finalAmount}</span>
      </div>

      <div className="tb-divider" />

      <div className="tb-center tb-footer">
        Payment: {sale.paymentMode.toUpperCase()}
        <br />
        Thank You 🙏
      </div>
    </div>
  );
};

export default ThermalBill;
