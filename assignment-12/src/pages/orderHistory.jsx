import { useSelector } from "react-redux";

function OrderHistory() {
  const orders = useSelector(
    (state) => state.orders.orders
  );

  return (
    <div className="cart-section">
      <h1>Order History</h1>

      {orders.length === 0 ? (
        <p>No Orders Found</p>
      ) : (
        orders.map((order) => (
          <div className="cart-item" key={order.id}>
            <h3>Order ID: {order.id}</h3>

            <p>Date: {order.date}</p>

            <p>
              Total Items:{" "}
              {order.items.reduce(
                (total, item) => total + item.quantity,
                0
              )}
            </p>

            <p>
              Final Price: ${order.finalPrice.toFixed(2)}
            </p>

            <h3>Order Confirmed!</h3>
          </div>
        ))
      )}
    </div>
  );
}

export default OrderHistory;