import React from "react";
import "./OrderSuccess.css";
import { useNavigate } from "react-router-dom";

const OrderSuccess = () => {

  const navigate = useNavigate();

  return (
    <div className="order-success">
      <h1>🎉 Order Placed Successfully 🎉</h1>
      <p>Your order has been placed with Cash on Delivery.</p>
      <p>Our team will deliver your food shortly.</p>

      <button onClick={()=>navigate("/")}>
        Back to Home
      </button>
    </div>
  );
};

export default OrderSuccess;