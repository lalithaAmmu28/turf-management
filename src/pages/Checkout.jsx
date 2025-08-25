// src/pages/Checkout.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ApiService from "../services/ApiService";
import UserNavbar from "../components/UserNavbar";

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      alert("Please login first!");
      navigate("/login");
    } else {
      loadCart();
    }
  }, []);

  const loadCart = async () => {
    try {
      const response = await ApiService.get(`/cart?userId=${user.id}`);
      setCartItems(response.data);
    } catch (error) {
      console.error("Error loading cart", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    try {
      // Simply clear the cart after checkout
      for (const item of cartItems) {
        await ApiService.delete(`/cart/${item.id}`);
      }
      alert("Checkout successful!");
      navigate("/user-dashboard");
    } catch (error) {
      console.error("Error during checkout", error);
      alert("Checkout failed");
    }
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (loading) return <p className="text-center mt-4">Loading checkout...</p>;

  return (
    <div>
      <UserNavbar />
      <div className="container mt-4">
        <h2 className="text-center mb-4">Checkout</h2>
        {cartItems.length === 0 ? (
          <p className="text-center">No items in cart.</p>
        ) : (
          <>
            <h4>Order Summary</h4>
            <ul className="list-group mb-3">
              {cartItems.map((item) => (
                <li
                  key={item.id}
                  className="list-group-item d-flex justify-content-between"
                >
                  {item.title} (x{item.quantity})
                  <span>₹{item.price * item.quantity}</span>
                </li>
              ))}
              <li className="list-group-item d-flex justify-content-between">
                <strong>Total</strong>
                <strong>₹{totalPrice}</strong>
              </li>
            </ul>

            <div className="text-end">
              <button
                className="btn btn-success"
                onClick={handleCheckout}
              >
                Confirm & Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Checkout;
