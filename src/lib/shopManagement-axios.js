import axios from "axios";

import { CONFIG } from "src/global-config";

const shopManagementAxiosInstance = axios.create({
  baseURL: CONFIG.shopManagementServiceUrl,
});

shopManagementAxiosInstance.interceptors.response.use(
  (response) => response,
  (error) =>
    Promise.reject(
      (error.response && error.response.data) || "Something went wrong!",
    ),
);

export default shopManagementAxiosInstance;

export const fetcher = async (args) => {
  try {
    const [url, config] = Array.isArray(args) ? args : [args];

    const res = await shopManagementAxiosInstance.get(url, { ...config });

    return res.data;
  } catch (error) {
    console.error("Failed to fetch:", error);
    throw error;
  }
};

export const shopManagementEndpoints = {
  shop: {
    getShop: "/shops/:shopId",
    createShop: "/shops",
    updateShop: "/shops/:shopId",
    deleteShop: "/shops/:shopId",
    listShops: "/shops",
  },

  shopManagementShareToken: {},
};
