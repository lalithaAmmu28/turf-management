import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ApiService from "../services/ApiService";
import UserNavbar from "../components/UserNavbar";

const Cart = () => {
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

  const updateQuantity = async (item, qty) => {
    if (qty < 1) return;
    try {
      await ApiService.put(`/cart/${item.id}`, { ...item, quantity: qty });
      loadCart();
    } catch (error) {
      console.error("Error updating quantity", error);
    }
  };

  const removeItem = async (id) => {
    try {
      await ApiService.delete(`/cart/${id}`);
      loadCart();
    } catch (error) {
      console.error("Error removing item", error);
    }
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (loading) return <p className="text-center mt-4">Loading cart...</p>;

  return (
    <div>
      <UserNavbar />
      <div className="container mt-4">
        <h2 className="text-center mb-4">Your Cart</h2>
        {cartItems.length === 0 ? (
          <p className="text-center">Your cart is empty.</p>
        ) : (
          <>
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Turf</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.id}>
                    <td>{item.title}</td>
                    <td>₹{item.price}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-secondary me-2"
                        onClick={() => updateQuantity(item, item.quantity - 1)}
                      >
                        -
                      </button>
                      {item.quantity}
                      <button
                        className="btn btn-sm btn-secondary ms-2"
                        onClick={() => updateQuantity(item, item.quantity + 1)}
                      >
                        +
                      </button>
                    </td>
                    <td>₹{item.price * item.quantity}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <h4 className="text-end">Total: ₹{totalPrice}</h4>
            <div className="text-end">
              <button
                className="btn btn-success"
                onClick={() => navigate("/checkout")}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
