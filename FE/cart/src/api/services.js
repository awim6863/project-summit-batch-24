import {authStore} from "./../../../shared/src/TasteLink-shared";

const api = authStore.getApiClient();

export const getCartItemByUserId = async () => {
    const res = await api.get("/carts/users");
    return res.data;
};

export const deleteCartItemByCartId = async(cartId) => {
    const res = await api.delete(`/carts/${cartId}`);
    return res.data;
};