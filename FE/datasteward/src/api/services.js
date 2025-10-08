import { authStore } from "../../../shared/src/TasteLink-shared";

const api = authStore.getApiClient();

export const getPendingProducts = async () => {
    
    const res = await api.get("/products", {
        params: {status: "PENDING"},
    });
    return res.data;
};

export const productApprovalBySteward = async (productId, status) => {
    const productApprovalDTO = {
        approvalStatus: status,
    };
    const res = await api.patch(`/products/${productId}/approval`, productApprovalDTO);
};