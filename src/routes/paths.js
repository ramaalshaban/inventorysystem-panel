const ROOTS = {
  AUTH: "/auth",
  DASHBOARD: "/dashboard",
};

export const paths = {
  auth: {
    login: `/`,
  },

  dashboard: {
    root: ROOTS.DASHBOARD,

    shopManagement: {
      root: `${ROOTS.DASHBOARD}/shopManagement`,

      shop: `${ROOTS.DASHBOARD}/shopManagement/shop`,

      shopManagementShareToken: `${ROOTS.DASHBOARD}/shopManagement/shopManagementShareToken`,
    },

    auth: {
      root: `${ROOTS.DASHBOARD}/auth`,

      user: `${ROOTS.DASHBOARD}/auth/user`,

      authShareToken: `${ROOTS.DASHBOARD}/auth/authShareToken`,
    },
  },
};
