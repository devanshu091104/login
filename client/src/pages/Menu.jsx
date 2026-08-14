import { useState } from "react";
import { useNavigate } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Hamburger",
    price: 200,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
  },
  {
    id: 2,
    name: "Fries",
    price: 100,
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877"
  },
  {
    id: 3,
    name: "Coke",
    price: 50,
    image:
      "https://images.unsplash.com/photo-1554866585-cd94860890b7"
  },
  {
    id: 4,
    name: "Pepsi",
    price: 50,
    image:
      "https://images.unsplash.com/photo-1629203849820-fdd70d49c38e"
  }
];

function Menu() {
  const navigate = useNavigate();

  const [cart, setCart] = useState({});

  const [showCart, setShowCart] = useState(false);

  const increase = (product) => {
    setCart((prev) => ({
      ...prev,
      [product.id]: (prev[product.id] || 0) + 1
    }));
  };

  const decrease = (product) => {
    setCart((prev) => {
      const quantity = prev[product.id] || 0;

      if (quantity <= 1) {
        const copy = { ...prev };
        delete copy[product.id];
        return copy;
      }

      return {
        ...prev,
        [product.id]: quantity - 1
      };
    });
  };

  const cartItems = products.filter(
    (product) => cart[product.id]
  );

  const total = cartItems.reduce(
    (sum, product) =>
      sum + product.price * cart[product.id],
    0
  );

  const cartCount = Object.values(cart).reduce(
    (sum, value) => sum + value,
    0
  );

  const checkout = () => {
    localStorage.setItem(
      "cart",
      JSON.stringify(
        cartItems.map((product) => ({
          ...product,
          quantity: cart[product.id]
        }))
      )
    );

    localStorage.setItem(
      "total",
      total
    );

    navigate("/checkout");
  };

  return (
    <div className="page">

      <nav className="navbar">

        <div className="logo">
          🍴 Food's Restaurant
        </div>

        <button
          className="cart-button"
          onClick={() => setShowCart(true)}
        >
          🛒 {cartCount}
        </button>

      </nav>

      <div className="products">

        {products.map((product) => (
          <div
            className="product-card"
            key={product.id}
          >

            <img
              src={product.image}
              alt={product.name}
            />

            <h2>{product.name}</h2>

            <p>
              Price: {product.price}
            </p>

            {cart[product.id] && (
              <p>
                Total: {cart[product.id]}
                <br />
                Cost (INR):{" "}
                {product.price *
                  cart[product.id]}
              </p>
            )}

            <div className="quantity-buttons">

              <button
                onClick={() =>
                  increase(product)
                }
              >
                +
              </button>

              <button
                onClick={() =>
                  decrease(product)
                }
              >
                −
              </button>

            </div>

          </div>
        ))}

      </div>

      {showCart && (
        <div className="modal-overlay">

          <div className="modal">

            <h2>Order Summary</h2>

            {cartItems.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              <>
                {cartItems.map((product) => (
                  <div
                    className="cart-row"
                    key={product.id}
                  >
                    <span>
                      {product.name}:{" "}
                      {cart[product.id]}
                    </span>

                    <div>
                      <button
                        onClick={() =>
                          increase(product)
                        }
                      >
                        +
                      </button>

                      <button
                        onClick={() =>
                          decrease(product)
                        }
                      >
                        −
                      </button>
                    </div>
                  </div>
                ))}

                <h3>
                  Total (INR): {total}
                </h3>

                <div className="modal-actions">

                  <button onClick={checkout}>
                    SAVE AND CHECKOUT
                  </button>

                  <button
                    onClick={() =>
                      setShowCart(false)
                    }
                  >
                    CANCEL
                  </button>

                </div>
              </>
            )}

          </div>

        </div>
      )}

    </div>
  );
}

export default Menu;