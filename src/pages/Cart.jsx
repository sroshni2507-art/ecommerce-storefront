import { Link } from "react-router-dom";
import { useCart } from "../context/useCart.js";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    cartTotal,
    cartCount
  } = useCart();

  if (cart.length === 0) {
    return (
      <main className="container">
        <div className="state-container empty-cart">
          <div className="empty-icon">🛒</div>

          <h1>Your cart is empty</h1>

          <p>
            Looks like you haven't added anything yet.
          </p>

          <Link to="/" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container cart-page">
      <h1>Shopping Cart</h1>

      <p>{cartCount} items in your cart</p>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img
                src={item.image}
                alt={item.title}
              />

              <div className="cart-item-info">
                <h3>{item.title}</h3>

                <p>${item.price.toFixed(2)} each</p>

                <button
                  className="remove-button"
                  onClick={() =>
                    removeFromCart(item.id)
                  }
                >
                  Remove
                </button>
              </div>

              <div className="quantity-controls">
                <button
                  aria-label="Decrease quantity"
                  onClick={() =>
                    decreaseQuantity(item.id)
                  }
                >
                  −
                </button>

                <span>{item.quantity}</span>

                <button
                  aria-label="Increase quantity"
                  onClick={() =>
                    increaseQuantity(item.id)
                  }
                >
                  +
                </button>
              </div>

              <strong>
                ${(item.price * item.quantity).toFixed(2)}
              </strong>
            </div>
          ))}

          <button
            className="clear-button"
            onClick={clearCart}
          >
            Clear Cart
          </button>
        </div>

        <aside className="order-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div className="summary-row grand-total">
            <span>Total</span>
            <strong>${cartTotal.toFixed(2)}</strong>
          </div>

          <Link to="/" className="continue-link">
            Continue Shopping
          </Link>
        </aside>
      </div>
    </main>
  );
}

export default Cart;