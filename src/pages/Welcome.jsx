import React from "react";
import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="container text-center mt-5">
      <h1 className="mb-4">Welcome to Turf Management System</h1>
      <button
        className="btn btn-primary mx-2"
        onClick={() => navigate("/login")}
      >
        Login
      </button>
      <button
        className="btn btn-success mx-2"
        onClick={() => navigate("/register")}
      >
        Register
      </button>
    </div>
  );
};

export default Welcome;
