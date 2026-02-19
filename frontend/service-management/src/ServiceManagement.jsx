import React, { useEffect, useState } from "react";
import "./App.css";

const ServiceManagement = () => {
  const [services, setServices] = useState([]);
  const [category, setCategory] = useState("");
  const [serviceName, setServiceName] = useState("");
  const [price, setPrice] = useState("");

  const API_URL = "http://localhost:8080/api/services";

  // Fetch all services
  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = () => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch((err) => console.error(err));
  };

  // Add Service
  const addService = () => {
    if (!category || !serviceName || !price) {
      alert("Please fill all fields");
      return;
    }

    fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        category,
        serviceName,
        price: parseFloat(price),
      }),
    })
      .then((res) => res.json())
      .then(() => {
        setCategory("");
        setServiceName("");
        setPrice("");
        fetchServices();
      });
  };

  // Delete Service
  const deleteService = (id) => {
    fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    }).then(() => fetchServices());
  };

  return (
    <div className="container">
      <h2>🌟 Service Management</h2>

      <div className="form">
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          type="text"
          placeholder="Service Name"
          value={serviceName}
          onChange={(e) => setServiceName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button className="add-btn" onClick={addService}>
          + Add
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Category</th>
            <th>Service Name</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {services.map((service, index) => (
            <tr key={service.id}>
              {/* Serial Number instead of DB ID */}
              <td>{index + 1}</td>

              <td>{service.category}</td>
              <td>{service.serviceName}</td>
              <td>₹ {service.price}</td>

              <td>
                <button
                  className="delete-btn"
                  onClick={() => deleteService(service.id)}
                >
                  ❌ Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ServiceManagement;
