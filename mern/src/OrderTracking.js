import React, { useState, useEffect } from "react";
import axios from "axios";

function OrderTracking() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  }, []);

  const filtered = orders.filter((item) =>
    item.orderId?.toLowerCase().includes(search.toLowerCase())
  );

  const steps = ["Order Placed", "Shipped", "Out for Delivery", "Delivered"];

  return (
    <div style={{ padding: "20px" }}>
        <center>
      <h2>Track Your Order</h2>
      <input
        type="text"
        placeholder="Search by Order ID..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", width: "250px", marginBottom: "20px" }}
      />
      </center>

      {filtered.map((item) => {
        const currentStep = steps.indexOf(item.status);

        return (
          <div
            key={item._id}
            style={{ border: "1px solid #ccc", padding: "20px", marginBottom: "15px" ,marginLeft:"100px",marginRight:"100px"}}
          >
            {/* Order info on left, Product image on right */}
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
              <div>
                <h3>Order ID: {item.orderId}</h3>
                <p>Customer: {item.customerName}</p>
                <p>Product: {item.productName}</p>
                <p>Price: <b>{item.price}</b></p>
              </div>

              {item.image && (
                <img
                  src={item.image}
                  alt="product"
                  style={{ width: "80px", height: "80px", border: "1px solid #ddd" }}
                />
              )}
            </div>

            {/* 4-Step Blue Progress Bar */}
            <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
              {steps.map((step, index) => {
                const isCompleted = index <= currentStep;
                const isLineBlue = index < currentStep;

                return (
                  <div
                    key={step}
                    style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, position: "relative" }}
                  >
                    {index < steps.length - 1 && (
                      <div
                        style={{
                          position: "absolute",
                          top: "14px",
                          left: "50%",
                          width: "100%",
                          height: "4px",
                          backgroundColor: isLineBlue ? "#1976d2" : "#ddd",
                          zIndex: 0
                        }}
                      />
                    )}

                    <div
                      style={{
                        width: "28px",
                        height: "28px",
                        borderRadius: "50%",
                        backgroundColor: isCompleted ? "#1976d2" : "#fff",
                        border: isCompleted ? "2px solid #1976d2" : "2px solid #ccc",
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: "bold",
                        zIndex: 1
                      }}
                    >
                      {isCompleted ? "✓" : ""}
                    </div>

                    <span
                      style={{
                        marginTop: "8px",
                        fontSize: "13px",
                        fontWeight: index === currentStep ? "bold" : "normal",
                        color: isCompleted ? "#000" : "#888"
                      }}
                    >
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default OrderTracking;
