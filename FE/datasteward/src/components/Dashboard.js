import React, { useState } from "react";
import { Box, Container, Typography } from "@mui/material";
import ProductGrid from "./ProductGrid";
import { useEffect } from "react";
import { getPendingProducts, productApprovalBySteward } from "../api/services";

const Dashboard = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getPendingProductsAsync = async () => {
        try{
            const products = await getPendingProducts();
            products?.map((p) => {
                if (p?.imagePath){
                const objectPath = p.imagePath.split("/");
                const objectName = objectPath[objectPath.length - 1];
                p.imageUrl = `http://localhost:3000/products/images/${objectName}`;
                }
            });
            setProducts(products);
        }catch(e){
            console.error("Pending product fetching error: ", e);
        }
    };
    getPendingProductsAsync();
  }, []);

  const handleStatusChange = async (id, status) => {
    try{
        await productApprovalBySteward(id, status);
        setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, approvalStatus: status } : p))
        );
    }catch(e){
        console.error("Product approval error", e);
    }
    
  };

  return (
    <Box sx={{ bgcolor: "#f4f6fb", minHeight: "100vh", py: 4 }}>
      <Container>
        <ProductGrid products={products} onStatusChange={handleStatusChange} />
      </Container>
    </Box>
  );
};

export default Dashboard;
