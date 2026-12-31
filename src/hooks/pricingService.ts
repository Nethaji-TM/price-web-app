import axios from 'axios';
import type { PriceRequest } from '../types/PriceRequest';

const api = axios.create({
    baseURL: "/api/pricing/v1",
    headers: {
        "Content-Type": "application/json"
    }
});

// Fetch prices by Store ID and Article ID
export const fetchPrices = async (
    storeID: String,
    articleID: String,
    page = 1,
    pageSize = 3
) => {
    const response = await api.get(
        `/prices/${storeID}/${articleID}`,
        {
            params: { page, pageSize }
        }
    );

    return response.data;
};

// Fetch all prices
export const getAllPrices = async () => {
    const response = await api.get("/getAllPrices");
    return response.data;
};

// Add new price
export const addPrice = async (priceRequest: PriceRequest) => {
    const response = await api.post(
        "/addPrice",
        priceRequest
    );

    return response.data;
};
