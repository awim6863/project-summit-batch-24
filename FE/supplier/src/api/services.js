import { authStore } from "./../../../shared/src/TasteLink-shared";

const api = authStore.getApiClient();


export const saveProduct = async (product) => {
    const formData = new FormData();

    formData.append("name", product.name);
    formData.append("unitPrice", product.unitPrice);
    formData.append("stockQuantity", product.stockQuantity);
    formData.append("description", product.description);
    formData.append("image", product.image);
    
    try{
        const response = await api.post("/products", formData, {
            headers: {
            "Content-Type": "multipart/form-data",
            },
        });

        return response.data?.productId;
    }catch(e){
        console.error("Failed to save product :", e);
    }
    
};

export const getSupplierProducts = async () => {
    try{
        const res = await api.get("/products/suppliers");

        return res.data;
    }catch(e){
        console.error("Failed to fetch supplier products :", e);
    }
};

export const deleteProductById = async (productId) => {
    try{
        const res = await api.delete(`products/${productId}`);
    }catch(e){
        console.error("product deletion failed: ", e);
    }
}

export const updateProduct = async (product) => {
    try{
        const res = await api.patch("/products", product);
    }catch(e){
        console.error("Product update failed :", e);
    }
}

