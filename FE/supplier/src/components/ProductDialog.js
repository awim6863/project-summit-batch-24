import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
} from "@mui/material";

const ProductDialog = ({ open, onClose, onSave, editMode, product }) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    unitPrice: "",
    stockQuantity: "",
    image: "",
    imageUrl: "", //image URL is tempory image blob url
  });

  useEffect(() => {
    if (product) {
      setFormData(product);
    } else {
      setFormData({ name: "", description: "", unitPrice: "", stockQuantity: "", image: "", imageUrl:"", });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image" && files.length > 0) {
      const imageUrl = URL.createObjectURL(files[0]);
      setFormData((prev) => ({ ...prev, [name]: files[0], imageUrl: imageUrl }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = () => {
    onSave({ ...formData});
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{editMode ? "Edit Product" : "Add Product"}</DialogTitle>
      <DialogContent>
        {!editMode && (
          <>
            <TextField
              margin="dense"
              label="Product Name"
              name="name"
              fullWidth
              value={formData.name}
              onChange={handleChange}
            />
            <TextField
              margin="dense"
              label="Description"
              name="description"
              fullWidth
              multiline
              rows={3}
              value={formData.description}
              onChange={handleChange}
            />

            
            <Button variant="contained" component="label" sx={{ mt: 2 }}>
              Upload Image
              <input
                type="file"
                hidden
                name="image"
                accept="image/*"
                onChange={handleChange}
              />
            </Button>
            {formData.imageUrl && (
              <Box sx={{ mt: 2 }}>
                <img
                  src={formData.imageUrl}
                  alt="preview"
                  style={{ width: "100%", borderRadius: "8px" }}
                />
              </Box>
            )}
          </>
        )}
        <TextField
          margin="dense"
          label="Unit Price"
          name="unitPrice"
          type="number"
          fullWidth
          value={formData.unitPrice}
          onChange={handleChange}
        />
        <TextField
          margin="dense"
          label="Stock Quantity"
          name="stockQuantity"
          type="number"
          fullWidth
          value={formData.stockQuantity}
          onChange={handleChange}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProductDialog;
