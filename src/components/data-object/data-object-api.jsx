import { lazy } from "react";

import { useDataObjectContext } from "../nav-section/data/context/index.js";

const ShopManagementGetShopApiPage = lazy(
  () => import("src/pages/dashboard/shopmanagement/shop/getshop-api"),
);

const ShopManagementCreateShopApiPage = lazy(
  () => import("src/pages/dashboard/shopmanagement/shop/createshop-api"),
);

const ShopManagementUpdateShopApiPage = lazy(
  () => import("src/pages/dashboard/shopmanagement/shop/updateshop-api"),
);

const ShopManagementDeleteShopApiPage = lazy(
  () => import("src/pages/dashboard/shopmanagement/shop/deleteshop-api"),
);

const ShopManagementListShopsApiPage = lazy(
  () => import("src/pages/dashboard/shopmanagement/shop/listshops-api"),
);

const AuthRegisterUserApiPage = lazy(
  () => import("src/pages/dashboard/auth/user/registeruser-api"),
);

const AuthUpdateUserApiPage = lazy(
  () => import("src/pages/dashboard/auth/user/updateuser-api"),
);

const AuthDeleteUserApiPage = lazy(
  () => import("src/pages/dashboard/auth/user/deleteuser-api"),
);

const AuthUpdateUserRoleApiPage = lazy(
  () => import("src/pages/dashboard/auth/user/updateuserrole-api"),
);

const AuthUpdatePasswordApiPage = lazy(
  () => import("src/pages/dashboard/auth/user/updatepassword-api"),
);

const AuthGetUserApiPage = lazy(
  () => import("src/pages/dashboard/auth/user/getuser-api"),
);

const AuthGetBriefUserApiPage = lazy(
  () => import("src/pages/dashboard/auth/user/getbriefuser-api"),
);

const AuthListUsersApiPage = lazy(
  () => import("src/pages/dashboard/auth/user/listusers-api"),
);

const APIComponents = {
  ShopManagementGetShopApiPage: <ShopManagementGetShopApiPage />,

  ShopManagementCreateShopApiPage: <ShopManagementCreateShopApiPage />,

  ShopManagementUpdateShopApiPage: <ShopManagementUpdateShopApiPage />,

  ShopManagementDeleteShopApiPage: <ShopManagementDeleteShopApiPage />,

  ShopManagementListShopsApiPage: <ShopManagementListShopsApiPage />,

  AuthRegisterUserApiPage: <AuthRegisterUserApiPage />,

  AuthUpdateUserApiPage: <AuthUpdateUserApiPage />,

  AuthDeleteUserApiPage: <AuthDeleteUserApiPage />,

  AuthUpdateUserRoleApiPage: <AuthUpdateUserRoleApiPage />,

  AuthUpdatePasswordApiPage: <AuthUpdatePasswordApiPage />,

  AuthGetUserApiPage: <AuthGetUserApiPage />,

  AuthGetBriefUserApiPage: <AuthGetBriefUserApiPage />,

  AuthListUsersApiPage: <AuthListUsersApiPage />,
};
export function DataObjectApi() {
  const { state } = useDataObjectContext();

  if (!state.selectedApi) return <h2>{state.name} API</h2>;

  return <>{state.selectedApi && APIComponents[state.selectedApi]}</>;
}
