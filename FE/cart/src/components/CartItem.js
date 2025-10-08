import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton,
  Box,
  Divider,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

const CartItem = ({ item, onDelete }) => {
  return (
    <Card
      sx={{
        display: "flex",
        alignItems: "center",
        p: 2,
        borderRadius: 3,
        boxShadow: 3,
        transition: "transform 0.2s",
        "&:hover": { transform: "scale(1.01)" },
      }}
    >
      {/* Product Image */}
      <CardMedia
        component="img"
        image={item.imageUrl || "https://via.placeholder.com/120"}
        alt={item.name}
        sx={{
          width: 120,
          height: 120,
          borderRadius: 2,
          objectFit: "cover",
          mr: 2,
        }}
      />

      {/* Product Details */}
      <CardContent sx={{ flex: 1, p: 1 }}>
        <Typography variant="h6" sx={{ color: "#0d47a1" }}>
          {item.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {item.description}
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
          <Typography variant="body1">
            <b>Price:</b> ${item.unitPrice.toFixed(2)}
          </Typography>
          <Typography variant="body1">
            <b>Qty:</b> {item.quantity}
          </Typography>
          <Typography variant="body1" sx={{ color: "#1976d2" }}>
            <b>Total:</b> ${(item.unitPrice * item.quantity).toFixed(2)}
          </Typography>
        </Box>
      </CardContent>

      <Divider orientation="vertical" flexItem sx={{ mx: 2 }} />

      {/* Delete Button */}
      <IconButton
        color="error"
        onClick={() => onDelete(item.id)}
        sx={{ mr: 1 }}
      >
        <DeleteIcon />
      </IconButton>
    </Card>
  );
};

export default CartItem;
