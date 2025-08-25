import React from "react";

const TurfCard = ({ turf, onEdit, onDelete, onAddToCart, isAdmin }) => {
  return (
    <div className="card m-3" style={{ width: "18rem" }}>
      <div className="card-body">
        <h5 className="card-title">{turf.title}</h5>
        <h6 className="card-subtitle mb-2 text-muted">{turf.location}</h6>
        <p className="card-text">{turf.description}</p>
        <p className="fw-bold">₹ {turf.price}</p>

        {isAdmin ? (
          <>
            <button
              className="btn btn-warning me-2"
              onClick={() => onEdit(turf)}
            >
              Edit
            </button>
            <button
              className="btn btn-danger"
              onClick={() => onDelete(turf.id)}
            >
              Delete
            </button>
          </>
        ) : (
          <button
            className="btn btn-success"
            onClick={() => onAddToCart(turf)}
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default TurfCard;
