import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ApiService from "../services/ApiService";

const EditTurf = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [turf, setTurf] = useState({
    title: "",
    location: "",
    price: "",
    description: "",
  });

  useEffect(() => {
    const loadTurf = async () => {
      try {
        const response = await ApiService.get(`/turfs/${id}`);
        setTurf(response.data);
      } catch (error) {
        console.error("Error loading turf", error);
      }
    };
    loadTurf();
  }, [id]);

  const handleChange = (e) => {
    setTurf({ ...turf, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await ApiService.put(`/turfs/${id}`, turf);
      alert("Turf updated successfully!");
      navigate("/admin-dashboard");
    } catch (error) {
      console.error("Error updating turf", error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Edit Turf</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Title</label>
          <input
            type="text"
            name="title"
            className="form-control"
            value={turf.title}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label>Location</label>
          <input
            type="text"
            name="location"
            className="form-control"
            value={turf.location}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label>Price</label>
          <input
            type="number"
            name="price"
            className="form-control"
            value={turf.price}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label>Description</label>
          <textarea
            name="description"
            className="form-control"
            value={turf.description}
            onChange={handleChange}
            required
          ></textarea>
        </div>
        <button type="submit" className="btn btn-primary">
          Update Turf
        </button>
      </form>
    </div>
  );
};

export default EditTurf;
