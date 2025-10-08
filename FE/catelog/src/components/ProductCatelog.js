import React, { useEffect, useState } from "react";
import { Grid, TextField, Box } from "@mui/material";
import ProductCard from "./ProductCard";
import {getApprovedProducts, addToCart} from "./../api/services";

export default function ProductCatalogue() {

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

   useEffect(()=> {
    const getApprovedProductsAsync = async() => {
      const products = await getApprovedProducts();
      products?.map((p) => {
        if (p?.imagePath){
          const objectPath = p.imagePath.split("/");
          const objectName = objectPath[objectPath.length - 1];
          p.imageUrl = `http://localhost:3000/products/images/${objectName}`;
        };
      });
      setProducts(products);
      setFilteredProducts(products);
    };
    try{
      getApprovedProductsAsync();
    }catch(e){
      console.error("Loading product error :", e);
    }
   }, []);

   const handleSearchChange = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    const filtered = products.filter((p) =>
      p.name.toLowerCase().includes(query)
    );
    setFilteredProducts(filtered);
  };

  const handleAddToCart = async(id, quantity) => {
    try{
      const cartItem = {
        productId: id,
        quantity: quantity,
      };
      await addToCart(cartItem)
    }catch(e){
      console.error("Failed to add cart item :", e);
    }
  };

  const handleViewDetail = (id) => {
    console.log("View detail:", id);
  };

  return (
    <Box sx={{ p: 4 }}>
      <Box sx={{ mb: 3, display: "flex", justifyContent: "center" }}>
        <TextField
          label="Search Products"
          variant="outlined"
          value={searchQuery}
          onChange={handleSearchChange}
          sx={{ width: "60%"}}
        />
      </Box>

      <Grid container spacing={2} justifyContent="center">
        {filteredProducts?.map((product) => (
          <Grid item key={product.id}>
            <ProductCard
              product={product}
              onAddToCart={handleAddToCart}
              onViewDetail={handleViewDetail}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
