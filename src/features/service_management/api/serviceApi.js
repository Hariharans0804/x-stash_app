import { apiCall } from "../../../utils";

// GET services
export const fetchServicesAPI = () => {
    return apiCall({ endpoint: "/services", method: "GET" });
};

// POST services
export const createServicesAPI = (serviceData) => {
    return apiCall({ endpoint: "/services", method: "POST", body: serviceData });
};

// PUT services (update using id in request body)
export const editServicesAPI = (serviceData) => {
    return apiCall({ endpoint: `/services`, method: "PUT", body: serviceData });
};

// DELETE services
export const deleteServicesAPI = (serviceData) => {
    return apiCall({ endpoint: "/services", method: "DELETE", body: serviceData });
};