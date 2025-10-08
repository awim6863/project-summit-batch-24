import React, { useState } from "react";
import { Box, Typography, Grid, Divider } from "@mui/material";
import CartItem from "./CartItem";
import { useEffect } from "react";
import { getCartItemByUserId, deleteCartItemByCartId } from './../api/services';

const CartDashboard = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const getCartItemByUserIdAsync = async () => {
        const cartItems = await getCartItemByUserId();
        setCartItems(cartItems);
    };
    try{
      getCartItemByUserIdAsync();
    }catch(e){
      console.error("Cart Item fetching error :", e);
    }
    
    
  }, []);

  const handleDelete = async (id) => {
    try{
      await deleteCartItemByCartId(id);
      setCartItems((prev) => prev.filter((item) => item.id !== id));
    }catch(e){
      console.error("Product deletion error");
    }
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  return (
    <Box
      sx={{
        bgcolor: "#f4f6fb",
        minHeight: "100vh",
        p: 4,
      }}
    >
      <Typography
        variant="h5"
        sx={{ color: "#1976d2", fontWeight: 600, mb: 3 }}
      >
        My Shopping Cart
      </Typography>

      <Grid container spacing={2}>
        {cartItems.map((item) => (
          <Grid item xs={12} key={item.id}>
            <CartItem item={item} onDelete={handleDelete} />
          </Grid>
        ))}
      </Grid>

      <Divider sx={{ my: 3 }} />
      <Typography variant="h6" sx={{ textAlign: "right", color: "#0d47a1" }}>
        Total: ${totalPrice.toFixed(2)}
      </Typography>
    </Box>
  );
};

export default CartDashboard;
