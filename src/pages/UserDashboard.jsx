import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ApiService from "../services/ApiService";
import UserNavbar from "../components/UserNavbar";

const UserDashboard = () => {
  const [turfs, setTurfs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else {
      loadTurfs();
    }
  }, []);

  const loadTurfs = async () => {
    try {
      const response = await ApiService.get("/turfs");
      setTurfs(response.data);
    } catch (error) {
      console.error("Error loading turfs", error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (turf) => {
    try {
      await ApiService.post("/cart", { ...turf, userId: user.id, quantity: 1 });
      alert("Added to cart!");
    } catch (error) {
      console.error("Error adding to cart", error);
    }
  };

  if (loading) return <p className="text-center mt-4">Loading turfs...</p>;

  return (
    <div>
      <UserNavbar />
      <div className="container mt-4">
        <h2 className="text-center mb-4">Browse Turfs</h2>
        <div className="row">
          {turfs.map((turf) => (
            <div className="col-md-4 mb-3" key={turf.id}>
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">{turf.title}</h5>
                  <p className="card-text">{turf.description}</p>
                  <p>Location: {turf.location}</p>
                  <p>Price: ₹{turf.price}</p>
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart(turf)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
