import { useEffect, useState } from "react";
import axios from "axios";

function Checkout() {
  const [message, setMessage] = useState(
    "Thank you for your order."
  );

  useEffect(() => {
    const placeOrder = async () => {
      try {
        const token =
          localStorage.getItem("token");

        const cart =
          JSON.parse(
            localStorage.getItem("cart")
          ) || [];

        const total =
          Number(
            localStorage.getItem("total")
          ) || 0;

        await axios.post(
          "http://localhost:5001/api/orders",
          {
            items: cart,
            total
          },
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        localStorage.removeItem("cart");
        localStorage.removeItem("total");
      } catch (error) {
        console.log(error);

        setMessage(
          "Unable to save order."
        );
      }
    };

    placeOrder();
  }, []);

  return (
    <div className="page">

      <nav className="navbar">
        <div className="logo">
          🍴 Food's Restaurant
        </div>
      </nav>

      <div className="checkout">

        <h1>Checkout</h1>

        <p>{message}</p>

      </div>

    </div>
  );
}

export default Checkout;