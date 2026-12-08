import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchProducts } from "../features/productsSlice.js";

import {
  addToCart,
  removeFromCart,
  updateQuantity
} from "../features/cart/cartSlice.js";

import "../style.css";

function Products() {
  const dispatch = useDispatch();

  const { ids, entities, loading, error } = useSelector(
    (state) => state.products
  );

  const cartItems = useSelector((state) => state.cart.items);

  // Search, Category and Sorting
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // Get all products
  const products = ids.map((id) => entities[id]);

  // Get unique categories
  const categories = [
    ...new Set(products.map((product) => product.category))
  ];

  // Filter products
  let filteredProducts = products.filter((product) => {
    const matchSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "all" || product.category === category;

    return matchSearch && matchCategory;
  });

  // Sort products by price
  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  // Total cart items
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Discount and Tax
  const discount = subtotal * 0.10;
  const tax = (subtotal - discount) * 0.05;
  const finalPrice = subtotal - discount + tax;

  if (loading) {
    return <h2>Loading Products...</h2>;
  }

  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div className="container">

      <h1>My Shopping Store</h1>

      <h2>Cart Items: {totalItems}</h2>

      {/* Search Box */}
      <input
        type="text"
        placeholder="Search Products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Category Filter */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="all">All Categories</option>

        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* Price Sorting */}
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="default">Default Sorting</option>
        <option value="low">Price: Low to High</option>
        <option value="high">Price: High to Low</option>
      </select>

      {/* Product List */}
      <div className="product-grid">

        {filteredProducts.length === 0 ? (
          <h2>No Products Found</h2>
        ) : (

          filteredProducts.map((product) => (

            <div className="product-card" key={product.id}>

              <img
                src={product.image}
                alt={product.title}
              />

              <h3>{product.title}</h3>

              <p>${product.price}</p>

              <p>Category: {product.category}</p>

              <button
                onClick={() => dispatch(addToCart(product))}
              >
                Add to Cart
              </button>

            </div>

          ))

        )}

      </div>

      {/* Shopping Cart */}
      <div className="cart-section">

        <h1>Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <p>Your Cart is Empty</p>
        ) : (

          cartItems.map((item) => (

            <div className="cart-item" key={item.id}>

              <img
                src={item.image}
                alt={item.title}
              />

              <h3>{item.title}</h3>

              <p>Price: ${item.price.toFixed(2)}</p>

              <button
                onClick={() =>
                  dispatch(
                    updateQuantity({
                      id: item.id,
                      quantity: item.quantity - 1
                    })
                  )
                }
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() =>
                  dispatch(
                    updateQuantity({
                      id: item.id,
                      quantity: item.quantity + 1
                    })
                  )
                }
              >
                +
              </button>

              <button
                onClick={() =>
                  dispatch(removeFromCart(item.id))
                }
              >
                Remove
              </button>

            </div>

          ))

        )}

        {/* Price Summary */}
        <div className="price-summary">

          <h2>Price Summary</h2>

          <p>Subtotal: ${subtotal.toFixed(2)}</p>

          <p>Discount (10%): -${discount.toFixed(2)}</p>

          <p>Tax (5%): ${tax.toFixed(2)}</p>

          <h2>Final Price: ${finalPrice.toFixed(2)}</h2>

        </div>

      </div>

    </div>
  );
}

export default Products;
