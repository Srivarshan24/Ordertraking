import React, { useState, useEffect } from "react";
import axios from "axios";

function AdminPage() {
  const [orders, setOrders] = useState([]);
  const [orderId, setOrderId] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  // Load orders from backend
  const getOrders = () => {
    axios.get("http://localhost:5000/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    getOrders();
  }, []);

  // Save new order
  const addOrder = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/orders", {
      orderId,
      customerName,
      productName,
      price,
      image
    })
      .then(() => {
        setOrderId("");
        setCustomerName("");
        setProductName("");
        setPrice("");
        setImage("");
        getOrders();
      })
      .catch((err) => alert("Error: " + err.message));
  };

  // Change status
  const updateStatus = (id, status) => {
    axios.put(`http://localhost:5000/orders/${id}`, { status })
      .then(() => getOrders())
      .catch((err) => alert("Error: " + err.message));
  };

  // Simple reusable styles
  const inputStyle = {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    fontSize: "14px"
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial, sans-serif", maxWidth: "1100px", margin: "0 auto" }}>
      <h2 style={{ color: "#333", marginBottom: "20px" }}>Admin Dashboard</h2>

      {/* Add Order Form */}
      <form
        onSubmit={addOrder}
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          backgroundColor: "#f8f9fa",
          padding: "15px",
          borderRadius: "8px",
          border: "1px solid #e0e0e0",
          marginBottom: "25px"
        }}
      >
        <input
          type="text"
          placeholder="Order ID (e.g., ORD103)"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          required
          style={inputStyle}
        />
        <input
          type="text"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          required
          style={inputStyle}
        />
        <input
          type="text"
          placeholder="Product Name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          required
          style={inputStyle}
        />
        <input
          type="text"
          placeholder="Price (e.g., ₹500)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          style={inputStyle}
        />
        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          style={{ ...inputStyle, width: "220px" }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#1976d2",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          + Add Order
        </button>
      </form>

      {/* Orders Table */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          borderRadius: "8px",
          overflow: "hidden"
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#333", color: "#fff", textAlign: "left" }}>
            <th style={{ padding: "12px" }}>Order ID</th>
            <th style={{ padding: "12px" }}>Image</th>
            <th style={{ padding: "12px" }}>Customer</th>
            <th style={{ padding: "12px" }}>Product</th>
            <th style={{ padding: "12px" }}>Price</th>
            <th style={{ padding: "12px" }}>Status</th>
            <th style={{ padding: "12px" }}>Change Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((item, index) => (
            <tr
              key={item._id}
              style={{
                backgroundColor: index % 2 === 0 ? "#ffffff" : "#f9f9f9",
                borderBottom: "1px solid #eee"
              }}
            >
              <td style={{ padding: "12px", fontWeight: "bold" }}>{item.orderId}</td>
              <td style={{ padding: "12px" }}>
                {item.image ? (
                  <img
                    src={item.image}
                    alt="product"
                    style={{ width: "45px", height: "45px", objectFit: "cover", borderRadius: "4px", border: "1px solid #ddd" }}
                  />
                ) : (
                  <span style={{ color: "#999", fontSize: "12px" }}>No image</span>
                )}
              </td>
              <td style={{ padding: "12px" }}>{item.customerName}</td>
              <td style={{ padding: "12px" }}>{item.productName}</td>
              <td style={{ padding: "12px" }}>{item.price || "-"}</td>
              <td style={{ padding: "12px" }}>
                <span
                  style={{
                    padding: "4px 10px",
                    borderRadius: "12px",
                    fontSize: "12px",
                    fontWeight: "bold",
                    backgroundColor: item.status === "Delivered" ? "#e8f5e9" : "#e3f2fd",
                    color: item.status === "Delivered" ? "#2e7d32" : "#1565c0"
                  }}
                >
                  {item.status}
                </span>
              </td>
              <td style={{ padding: "12px" }}>
                <select
                  value={item.status}
                  onChange={(e) => updateStatus(item._id, e.target.value)}
                  style={{ padding: "6px 10px", borderRadius: "4px", border: "1px solid #ccc", cursor: "pointer" }}
                >
                  <option value="Order Placed">Order Placed</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Out for Delivery">Out for Delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminPage;
