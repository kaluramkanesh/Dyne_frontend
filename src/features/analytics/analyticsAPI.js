import axiosClient from "../../services/axiosClient";

export const fetchProducts = (params) => {
    return axiosClient.get("/products", { params });
};

export const uploadFile = (formData) => {
    return axiosClient.post("/sales/import", formData);
};
