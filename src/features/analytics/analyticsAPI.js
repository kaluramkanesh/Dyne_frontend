import axiosClient from "../../services/axiosClient";

export const fetchProducts = () => {
    return axiosClient.get("/products");
};

export const uploadFile = (formData) => {
    return axiosClient.post("/sales/import", formData);
};