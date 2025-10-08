import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Grid,
  Fab,
  Box,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

import ProductCard from "./ProductCard";
import ProductDialog from "./ProductDialog";
import ConfirmDialog from "./ConfirmDialog";

import { saveProduct, getSupplierProducts, deleteProductById, updateProduct } from "./../api/services";
import { useEffect } from "react";

const SupplierDashboard = () => {

  const [products, setProducts] = useState([]);

  const [openDialog, setOpenDialog] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      const products = await getSupplierProducts();
      products.map((p) => {
        if (p?.imagePath){
          const objectName = p.imagePath.split("/")[1];
          p.imageUrl = `http://localhost:3000/products/images/${objectName}`;
        }
        
      });
      setProducts(products);
    };

    fetchProducts();
  }, []);

  // Add product
  const handleAddClick = () => {
    setEditMode(false);
    setCurrentProduct(null);
    setOpenDialog(true);
  };

  // Edit product
  const handleEditClick = (product) => {
    setEditMode(true);
    setCurrentProduct(product);
    setOpenDialog(true);
  };

  // Save product (new or update)
  const handleSaveProduct = async (product) => {
    if (editMode) {

      await updateProduct(product);

      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? product : p))
      );
    } else {

      const productId = await saveProduct(product);

      setProducts((prev) => [
        ...prev,
        { ...product, id: productId },
      ]);
    }
  };

  // Delete product
  const handleDeleteClick = (product) => {
    setCurrentProduct(product);
    setConfirmDialog(true);
  };

  const handleConfirmDelete = async() => {

    await deleteProductById(currentProduct?.id);
    setProducts((prev) => prev.filter((p) => p?.id !== currentProduct?.id));
    setConfirmDialog(false);
  };

  return (
    <Box sx={{ flexGrow: 1 }}>

      {/* Product Grid */}
      <Container sx={{ mt: 4 }}>
        <Grid container spacing={3}>
          {products?.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <ProductCard
                product={product}
                onEdit={() => handleEditClick(product)}
                onDelete={() => handleDeleteClick(product)}
              />
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Add Button */}
      <Fab
        color="primary"
        aria-label="add"
        sx={{ position: "fixed", bottom: 24, right: 24 }}
        onClick={handleAddClick}
      >
        <AddIcon />
      </Fab>

      {/* Add/Edit Dialog */}
      <ProductDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        onSave={handleSaveProduct}
        editMode={editMode}
        product={currentProduct}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={confirmDialog}
        onClose={() => setConfirmDialog(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Product"
        message={`Are you sure you want to delete "${currentProduct?.name}"?`}
      />
    </Box>
  );
};

export default SupplierDashboard;
