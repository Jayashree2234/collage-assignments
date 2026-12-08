import Products from "./pages/products";
import Login from "./pages/login";
import Checkout from "./pages/checkout";
import OrderHistory from "./pages/orderHistory";

function App() {
  return (
    <>
      <Login />
      <Products />
      <Checkout />
      <OrderHistory />
    </>
  );
}

export default App;