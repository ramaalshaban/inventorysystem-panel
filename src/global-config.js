import { paths } from "src/routes/paths";

export const CONFIG = {
  appName: "Inventory System for Bookshop Chains",
  assetsDir: import.meta.env.VITE_ASSETS_DIR ?? "",

  shopManagementServiceUrl:
    import.meta.env.VITE_SHOPMANAGEMENT_SERVICE_URL ?? "",

  authServiceUrl: import.meta.env.VITE_AUTH_SERVICE_URL ?? "",

  auth: {
    skip: false,
    redirectPath: "/panel" + paths.dashboard.root,
  },
};
