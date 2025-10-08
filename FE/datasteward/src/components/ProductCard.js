import React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Stack,
  Chip,
} from "@mui/material";

const ProductCard = ({ product, onStatusChange }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case "APPROVED":
        return "success";
      case "REJECTED":
        return "error";
      default:
        return "warning";
    }
  };

  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: 3,
        transition: "transform 0.2s",
        "&:hover": { transform: "scale(1.02)" },
      }}
    >
      <CardMedia
        component="img"
        height="160"
        image={product?.imageUrl}
        alt={product.name}
        sx={{ objectFit: "cover" }}
      />
      <CardContent>
        <Typography variant="h6" gutterBottom color="primary">
          {product?.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {product?.description}
        </Typography>

        <Typography sx={{ mt: 1 }}>
          <b>Price:</b> ${product?.unitPrice.toFixed(2)}
        </Typography>
        <Typography>
          <b>Supplier:</b> {product?.supplierId}
        </Typography>
        <Typography>
          <b>Stock:</b> {product?.stockQuantity}
        </Typography>

        <Chip
          label={product?.approvalStatus}
          color={getStatusColor(product?.approvalStatus)}
          sx={{ mt: 1 }}
        />

        {product?.approvalStatus === "PENDING" && (
          <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
            <Button
              variant="contained"
              color="primary"
              fullWidth
              onClick={() => onStatusChange(product?.id, "APPROVED")}
            >
              Approve
            </Button>
            <Button
              variant="contained"
              color="error"
              fullWidth
              onClick={() => onStatusChange(product?.id, "REJECTED")}
            >
              Reject
            </Button>
          </Stack>
        )}
      </CardContent>
    </Card>
  );
};

export default ProductCard;
