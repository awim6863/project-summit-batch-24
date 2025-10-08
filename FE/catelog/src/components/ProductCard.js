import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  IconButton
} from "@mui/material";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";


const MAX_DESCRIPTION_LENGTH = 80; // characters before "Read more"

const ProductCard = ({ product, onAddToCart, onViewDetail }) => {
  const [expanded, setExpanded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const toggleDescription = () => setExpanded((prev) => !prev);

  const displayedDescription =
    expanded || product?.description.length <= MAX_DESCRIPTION_LENGTH
      ? product?.description
      : product?.description.slice(0, MAX_DESCRIPTION_LENGTH) + "...";

  return (
    <Card sx={{ maxWidth: 280, borderRadius: 3, boxShadow: 4 }}>
      <CardMedia
        component="img"
        height="180"
        image={product?.imageUrl}
        alt={product?.name}
      />
      <CardContent>
        {/* Product Name */}
        <Typography variant="h6" component="div" gutterBottom>
          {product?.name}
        </Typography>

        {/* Product Description with Read More */}
        <Typography variant="body2" color="text.secondary">
          {displayedDescription}
        </Typography>
        {product?.description.length > MAX_DESCRIPTION_LENGTH && (
          <Button size="small" onClick={toggleDescription}>
            {expanded ? "Read less" : "Read more"}
          </Button>
        )}

        <Box sx={{mt: 1, display: "flex", justifyContent: "space-between"}}>
          <Typography variant="subtitle1" color="primary" sx={{ mt: 1 }}>
            ${product?.unitPrice.toFixed(2)}
          </Typography>

          <Box display="flex" alignItems="center">
            <IconButton
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              color="primary"
            >
              <RemoveIcon />
            </IconButton>
            <Typography sx={{ mx: 1 }}>{quantity}</Typography>
            <IconButton onClick={() => setQuantity((q) => q + 1)} color="primary">
              <AddIcon />
            </IconButton>
          </Box>
        </Box>


        {/* Actions */}
        <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
          {onViewDetail && (
            <Button
              variant="outlined"
              size="small"
              onClick={() => onViewDetail(product.id)}
            >
              View
            </Button>
          )}
          {onAddToCart && (
            <Button
              variant="contained"
              size="small"
              onClick={() => onAddToCart(product.id, quantity)}
            >
              Add to Cart
            </Button>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
