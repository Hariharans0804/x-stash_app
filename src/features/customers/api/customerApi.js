import { apiCall } from "../../../utils";

// GET customers
export const fetchCustomersAPI = () => {
    return apiCall({ endpoint: "/customers", method: "GET" });
};

// POST customers
export const createCustomerAPI = (customerData) => {
    return apiCall({ endpoint: "/customers", method: "POST", body: customerData });
};

// PUT customers (update using id in request body)
export const editCustomerAPI = (customerData) => {
    return apiCall({ endpoint: `/customers`, method: "PUT", body: customerData });
};

// DELETE customers
export const deleteCustomerAPI = (customerData) => {
    return apiCall({ endpoint: "/customers", method: "DELETE", body: customerData });
};