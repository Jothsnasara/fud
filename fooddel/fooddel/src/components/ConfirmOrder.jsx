import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { Box, Paper, Typography, Button, TextField, RadioGroup, FormControlLabel, Radio } from "@mui/material";

const ConfirmOrder = () => {
  const { state } = useLocation(); // food item from Menu.jsx
  const navigate = useNavigate();

  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("COD");

  const handleConfirm = async () => {
    if (!address) {
      alert("Please enter delivery address!");
      return;
    }

    try {
      const user_id = localStorage.getItem("loggedInUser");
      if (!user_id) {
        alert("Please login first!");
        return;
      }

      const response = await axios.post("http://localhost:5000/orders", {
        user_id,
        item_id: state.id,
        quantity: state.quantity || 1,
        address,
        payment_method: payment,
      });

      // Navigate to Orders page after successful order
      navigate("/orders", { state: { newOrder: response.data.order } });
    } catch (err) {
      console.error(err);
      alert("❌ Failed to place order");
    }
  };

  return (
    <Box sx={{ height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "linear-gradient(to right, #fff3e0, #ffe0e0)" }}>
      <Paper sx={{ p: 4, borderRadius: 3, width: 400, textAlign: "center", boxShadow: "0px 6px 20px rgba(0,0,0,0.3)" }}>
        <Typography variant="h5" sx={{ fontWeight: "bold", color: "#d32f2f", mb: 2 }}>Confirm Your Order</Typography>

        <img src={state?.image} alt={state?.name} style={{ width: "100%", borderRadius: 10, marginBottom: 15 }} />
        <Typography variant="h6">{state?.name}</Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>₹{state?.price}</Typography>

        <TextField label="Delivery Address" fullWidth multiline rows={3} value={address} onChange={(e) => setAddress(e.target.value)} sx={{ mb: 2 }} />

        <Typography variant="body1" sx={{ fontWeight: "bold", mb: 1 }}>Select Payment Method</Typography>
        <RadioGroup value={payment} onChange={(e) => setPayment(e.target.value)}>
          <FormControlLabel value="COD" control={<Radio />} label="Cash on Delivery" />
          <FormControlLabel value="Card" control={<Radio />} label="Credit / Debit Card" />
          <FormControlLabel value="UPI" control={<Radio />} label="UPI" />
        </RadioGroup>

        <Button variant="contained" color="primary" fullWidth sx={{ mt: 3 }} onClick={handleConfirm}>✅ Confirm Order</Button>
      </Paper>
    </Box>
  );
};

export default ConfirmOrder;
