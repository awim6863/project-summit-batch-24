import {authStore} from "./../../../shared/src/TasteLink-shared";

const api = authStore.getApiClient();

export const getApprovedProducts = async () => {

    const res = await api.get("/products", {
        params: {status: "APPROVED"},
    });

    return res.data;
};

export const addToCart = async (cartItem) => {
    const res = await api.post("/carts", cartItem);
}



