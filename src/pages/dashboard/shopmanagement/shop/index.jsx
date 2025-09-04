import { lazy, useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";

import { GridActionsCellItem } from "@mui/x-data-grid";

import { CONFIG } from "src/global-config";
import { useShopManagementListShops } from "src/actions/shopManagement";

import { Iconify } from "src/components/iconify";

import { DashboardContent } from "../../../../layouts/dashboard/index.js";
import { useDataObjectContext } from "../../../../components/nav-section/data/context";
import {
  DataObjectApi,
  DataObjectList,
} from "../../../../components/data-object/index.js";
import { useBoolean } from "minimal-shared/hooks";

// ----------------------------------------------------------------------
// TODO: Add the feature to tell the user what crud route need to be created to use add,update and delete

const metadata = {
  title: `Shop data - ShopManagement module - ${CONFIG.appName}`,
};

const ShopManagementUpdateShopModal = lazy(
  () => import("src/components/modals/shopmanagement/shop/updateshop-modal"),
);

const ShopManagementDeleteShopModal = lazy(
  () => import("src/components/modals/shopmanagement/shop/deleteshop-modal"),
);

export default function ShopManagementShopAppPage() {
  const [selectedShop, setSelectedShop] = useState(null);

  const openEditDialog = useBoolean();

  const openDeleteDialog = useBoolean();

  const { setField, state } = useDataObjectContext();

  const { searchResults: options, searchLoading: loading } =
    useShopManagementListShops();

  const OnEditClickHandler = (row) => {
    setSelectedShop(row);
    openEditDialog.onTrue();
  };

  const OnDeleteClickHandler = (row) => {
    setSelectedShop(row);
    openDeleteDialog.onTrue();
  };

  useEffect(() => {
    setField("name", "Shop");
    setField("selectedApi", null);
    setField("defaultListRouteName", "listshops");

    setField("createModal", "ShopManagementCreateShopModal");

    setField("cruds", [
      {
        name: "GetShop",
        method: "GET",
        color: "primary",
        componentName: "ShopManagementGetShopApiPage",
      },

      {
        name: "CreateShop",
        method: "CREATE",
        color: "success",
        componentName: "ShopManagementCreateShopApiPage",
      },

      {
        name: "UpdateShop",
        method: "UPDATE",
        color: "info",
        componentName: "ShopManagementUpdateShopApiPage",
      },

      {
        name: "DeleteShop",
        method: "DELETE",
        color: "error",
        componentName: "ShopManagementDeleteShopApiPage",
      },

      {
        name: "ListShops",
        method: "LIST",
        color: "primary",
        componentName: "ShopManagementListShopsApiPage",
      },
    ]);
  }, [setField]);

  const columns = [
    { field: "shopCode", headerName: "shopCode", flex: 1 },

    { field: "name", headerName: "name", flex: 1 },

    { field: "addressLine", headerName: "addressLine", flex: 1 },

    { field: "city", headerName: "city", flex: 1 },

    { field: "state", headerName: "state", flex: 1 },

    { field: "postalCode", headerName: "postalCode", flex: 1 },

    { field: "country", headerName: "country", flex: 1 },

    { field: "phone", headerName: "phone", flex: 1 },

    { field: "notes", headerName: "notes", flex: 1 },
    {
      type: "actions",
      field: "actions",
      headerName: "Actions",
      width: 80,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      getActions: (params) => [
        <GridActionsCellItem
          showInMenu
          icon={<Iconify icon="solar:pen-bold" />}
          label="Update"
          onClick={() => OnEditClickHandler(params.row)}
        />,

        <GridActionsCellItem
          showInMenu
          icon={<Iconify icon="solar:trash-bin-trash-bold" />}
          label="Delete"
          onClick={() => OnDeleteClickHandler(params.row)}
          sx={{ color: "error.main" }}
        />,
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <DashboardContent maxWidth="xl">
        {state.display === "List" ? (
          <DataObjectList columns={columns} rows={options} />
        ) : (
          <DataObjectApi />
        )}
      </DashboardContent>

      <ShopManagementUpdateShopModal
        openDialog={openEditDialog}
        selectedShop={selectedShop}
      />

      <ShopManagementDeleteShopModal
        openDialog={openDeleteDialog}
        selectedId={selectedShop?.id}
      />
    </>
  );
}
