import {
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Link,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
} from "@mui/material";
import { TableHeadCustom } from "../../../table/index.js";
import { Iconify } from "../../../iconify/index.js";
import { useTheme } from "@mui/material/styles";

import { Form, Field } from "../../../hook-form";
import * as zod from "zod";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import LoadingButton from "@mui/lab/LoadingButton";
import { mutate } from "swr";

import shopManagementAxios, {
  shopManagementEndpoints,
} from "../../../../lib/shopManagement-axios.js";

const UPDATE_TABLE_HEAD = [
  { id: "propertyName", label: "Property Name", width: "30%" },
  { id: "propertyValue", label: "Property Value", width: "70%" },
];

const ShopSchema = zod.object({
  shopCode: zod.string().nullable(),

  name: zod.string().nullable(),

  addressLine: zod.string().nullable(),

  city: zod.string().nullable(),

  state: zod.string().nullable(),

  postalCode: zod.string().nullable(),

  country: zod.string().nullable(),

  phone: zod.string().nullable(),

  notes: zod.string().nullable(),
});

export default function ShopManagementUpdateShopModal({
  openDialog,
  selectedShop,
}) {
  const [error, setError] = useState(null);

  const theme = useTheme();

  const requestParams = [
    { name: "shopCode", value: selectedShop?.shopCode ?? "", type: "String" },

    { name: "name", value: selectedShop?.name ?? "", type: "String" },

    {
      name: "addressLine",
      value: selectedShop?.addressLine ?? "",
      type: "String",
    },

    { name: "city", value: selectedShop?.city ?? "", type: "String" },

    { name: "state", value: selectedShop?.state ?? "", type: "String" },

    {
      name: "postalCode",
      value: selectedShop?.postalCode ?? "",
      type: "String",
    },

    { name: "country", value: selectedShop?.country ?? "", type: "String" },

    { name: "phone", value: selectedShop?.phone ?? "", type: "String" },

    { name: "notes", value: selectedShop?.notes ?? "", type: "Text" },
  ];

  const defaultValues = {
    shopCode: selectedShop?.shopCode ?? "",

    name: selectedShop?.name ?? "",

    addressLine: selectedShop?.addressLine ?? "",

    city: selectedShop?.city ?? "",

    state: selectedShop?.state ?? "",

    postalCode: selectedShop?.postalCode ?? "",

    country: selectedShop?.country ?? "",

    phone: selectedShop?.phone ?? "",

    notes: selectedShop?.notes ?? "",
  };

  const methods = useForm({
    resolver: zodResolver(ShopSchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    setValue,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      if (selectedShop?.id) {
        const response = await shopManagementAxios.patch(
          shopManagementEndpoints.shop.updateShop.replace(
            ":shopId",
            selectedShop?.id,
          ),
          data,
        );
        setError(null);
        reset();
        console.info("RESPONSE", response);
        await mutate([shopManagementEndpoints.shop.listShops]);
        openDialog.onFalse();
      }
    } catch (ex) {
      console.error(ex);
      setError(ex);
    }
  });

  useEffect(() => {
    methods.reset({
      shopCode: selectedShop?.shopCode ?? "",

      name: selectedShop?.name ?? "",

      addressLine: selectedShop?.addressLine ?? "",

      city: selectedShop?.city ?? "",

      state: selectedShop?.state ?? "",

      postalCode: selectedShop?.postalCode ?? "",

      country: selectedShop?.country ?? "",

      phone: selectedShop?.phone ?? "",

      notes: selectedShop?.notes ?? "",
    });
  }, [selectedShop]);

  if (!selectedShop) return null;

  return (
    <Dialog open={openDialog.value} maxWidth="md">
      <DialogTitle>Update Shop</DialogTitle>

      <Form methods={methods} onSubmit={onSubmit}>
        <DialogContent>
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 600 }}>
              <TableHeadCustom headCells={UPDATE_TABLE_HEAD} />

              <TableBody>
                {requestParams.map((row) => (
                  <TableRow key={row.name}>
                    <TableCell
                      sx={{ backgroundColor: theme.palette.grey[100] }}
                    >
                      <Chip variant="soft" label={row.name} />
                    </TableCell>
                    <TableCell>
                      {row.type === "Boolean" ? (
                        <Field.Checkbox name={row.name} />
                      ) : (
                        <Field.Text name={row.name} />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          {error && (
            <DialogContentText color="error">
              {error.message
                ? error.message
                : "An error occurred while creating the shop."}
            </DialogContentText>
          )}
        </DialogContent>

        <DialogActions className="gap-2">
          <Link
            component="button"
            type="button"
            underline="always"
            onClick={openDialog.onFalse}
          >
            Cancel
          </Link>
          <LoadingButton
            type="submit"
            variant="contained"
            size="large"
            loading={isSubmitting}
            startIcon={<Iconify icon="material-symbols:save-outline" />}
          >
            Save
          </LoadingButton>
        </DialogActions>
      </Form>
    </Dialog>
  );
}
