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
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import LoadingButton from "@mui/lab/LoadingButton";
import { mutate } from "swr";

import shopManagementAxios, {
  shopManagementEndpoints,
} from "../../../../lib/shopManagement-axios.js";

const ADD_TABLE_HEAD = [
  { id: "propertyName", label: "Property Name", width: "30%" },
  { id: "propertyValue", label: "Property Value", width: "70%" },
];

const requestParams = [
  { name: "shopCode", value: "", type: "String" },

  { name: "name", value: "", type: "String" },

  { name: "addressLine", value: "", type: "String" },

  { name: "city", value: "", type: "String" },

  { name: "state", value: "", type: "String" },

  { name: "postalCode", value: "", type: "String" },

  { name: "country", value: "", type: "String" },

  { name: "phone", value: "", type: "String" },

  { name: "notes", value: "", type: "Text" },
];

const ShopSchema = zod.object({
  shopCode: zod.string().min(1, { message: "shopCode is required" }),

  name: zod.string().min(1, { message: "name is required" }),

  addressLine: zod.string().min(1, { message: "addressLine is required" }),

  city: zod.string().min(1, { message: "city is required" }),

  state: zod.string().nullable(),

  postalCode: zod.string().nullable(),

  country: zod.string().nullable(),

  phone: zod.string().nullable(),

  notes: zod.string().nullable(),
});

export default function ShopManagementCreateShopModal({ openDialog }) {
  const [error, setError] = useState(null);

  const theme = useTheme();

  const defaultValues = {
    shopCode: "",

    name: "",

    addressLine: "",

    city: "",

    state: "",

    postalCode: "",

    country: "",

    phone: "",

    notes: "",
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
      const response = await shopManagementAxios.post(
        shopManagementEndpoints.shop.createShop,
        data,
      );
      setError(null);
      reset();
      console.info("RESPONSE", response);
      await mutate([shopManagementEndpoints.shop.listShops]);
      openDialog.onFalse();
    } catch (ex) {
      console.error(ex);
      setError(ex);
    }
  });

  return (
    <Dialog open={openDialog.value} maxWidth="md">
      <DialogTitle>Create Shop</DialogTitle>

      <Form methods={methods} onSubmit={onSubmit}>
        <DialogContent>
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 600 }}>
              <TableHeadCustom headCells={ADD_TABLE_HEAD} />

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
