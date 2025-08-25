import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminNavbar from "../components/AdminNavbar";

const AdminDashboard = () => {
  const [turfs, setTurfs] = useState([]);
  const [newTurf, setNewTurf] = useState({ title: "", location: "", price: "", description: "" });
  const [editTurf, setEditTurf] = useState(null);

  // Fetch turfs
  useEffect(() => {
    axios.get("http://localhost:5000/turfs").then((res) => setTurfs(res.data));
   
  }, []);

  // Add Turf
  const handleAddTurf = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/turfs", newTurf).then((res) => {
      setTurfs([...turfs, res.data]);
      setNewTurf({ title: "", location: "", price: "", description: "" });
    });
  };

  // Update Turf
  const handleUpdateTurf = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:5000/turfs/${editTurf.id}`, editTurf).then((res) => {
      setTurfs(turfs.map((t) => (t.id === editTurf.id ? res.data : t)));
      setEditTurf(null);
    });
  };

  // Delete Turf
  const handleDeleteTurf = (id) => {
    axios.delete(`http://localhost:5000/turfs/${id}`).then(() => {
      setTurfs(turfs.filter((t) => t.id !== id));
    });
  };

  return (
    <div>
      <AdminNavbar />
      <div className="container mt-4">
        <h2>Admin Dashboard</h2>

        {/* Bootstrap Tabs */}
        <ul className="nav nav-tabs" id="adminTabs" role="tablist">
          <li className="nav-item">
            <button className="nav-link active" id="turfs-tab" data-bs-toggle="tab" data-bs-target="#turfs">
              Manage Turfs
            </button>
          </li>
          
        </ul>

        <div className="tab-content mt-3">
          {/* Manage Turfs */}
          <div className="tab-pane fade show active" id="turfs">
            <h4>Manage Turfs</h4>

            {/* Turf Form */}
            <form onSubmit={editTurf ? handleUpdateTurf : handleAddTurf} className="mb-3">
              <input
                type="text"
                placeholder="Title"
                className="form-control mb-2"
                value={editTurf ? editTurf.title : newTurf.title}
                onChange={(e) =>
                  editTurf
                    ? setEditTurf({ ...editTurf, title: e.target.value })
                    : setNewTurf({ ...newTurf, title: e.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="Location"
                className="form-control mb-2"
                value={editTurf ? editTurf.location : newTurf.location}
                onChange={(e) =>
                  editTurf
                    ? setEditTurf({ ...editTurf, location: e.target.value })
                    : setNewTurf({ ...newTurf, location: e.target.value })
                }
                required
              />
              <input
                type="number"
                placeholder="Price"
                className="form-control mb-2"
                value={editTurf ? editTurf.price : newTurf.price}
                onChange={(e) =>
                  editTurf
                    ? setEditTurf({ ...editTurf, price: e.target.value })
                    : setNewTurf({ ...newTurf, price: e.target.value })
                }
                required
              />
              <textarea
                placeholder="Description"
                className="form-control mb-2"
                value={editTurf ? editTurf.description : newTurf.description}
                onChange={(e) =>
                  editTurf
                    ? setEditTurf({ ...editTurf, description: e.target.value })
                    : setNewTurf({ ...newTurf, description: e.target.value })
                }
                required
              />
              <button type="submit" className="btn btn-primary">
                {editTurf ? "Update Turf" : "Add Turf"}
              </button>
              {editTurf && (
                <button
                  type="button"
                  className="btn btn-secondary ms-2"
                  onClick={() => setEditTurf(null)}
                >
                  Cancel
                </button>
              )}
            </form>

            {/* Turf List */}
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Location</th>
                  <th>Price</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {turfs.map((turf) => (
                  <tr key={turf.id}>
                    <td>{turf.title}</td>
                    <td>{turf.location}</td>
                    <td>{turf.price}</td>
                    <td>{turf.description}</td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => setEditTurf(turf)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteTurf(turf.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
