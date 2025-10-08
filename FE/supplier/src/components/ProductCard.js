import React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  IconButton,
  Box,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const ProductCard = ({ product, onEdit, onDelete }) => {

  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3, minHeight: 400, minWidth: 300, display: "flex", flexDirection: "column" }}>
      <CardMedia
        component="img"
        height="250"
        image={product?.imageUrl}
        alt={product.name}
      />
      <CardContent>
        <Typography variant="h6">{product.name}</Typography>
        <Typography variant="body2" color="text.secondary">
          {product.description}
        </Typography>
        <Typography variant="subtitle1" color="primary">
          ${product.unitPrice} | Stock: {product.stockQuantity}
        </Typography>
        <Box sx={{ mt: 1, display: "flex", gap: 1 }}>
          <IconButton color="primary" onClick={onEdit}>
            <EditIcon />
          </IconButton>
          <IconButton color="error" onClick={onDelete}>
            <DeleteIcon />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
