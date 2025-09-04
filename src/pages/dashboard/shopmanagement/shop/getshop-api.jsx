import { useState } from "react";

import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import {
  Button,
  TextField,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";

import { useShopManagementGetShop } from "src/actions/shopManagement";

import { JsonResponse } from "../../../../components/json-response";
import { TableResponse } from "../../../../components/table-response";

export default function ShopManagementGetShopApiPage() {
  const [view, setView] = useState("Table");

  const [inputShopId, setInputShopId] = useState("");
  const [submittedShopId, setSubmittedShopId] = useState(null);

  const { shop, shopLoading, shopError } =
    useShopManagementGetShop(submittedShopId);

  const handleGetShop = () => {
    setSubmittedShopId(inputShopId);
  };

  return (
    <>
      <Box marginY="2rem">
        <Typography variant="h4" marginBottom="1.5rem">
          GET
        </Typography>

        <Box component="div" gap="1rem" display="flex" key="0">
          <Box minWidth="35%">
            <TextField
              size="small"
              variant="outlined"
              fullWidth
              label="shopId"
              value={inputShopId}
              onChange={(e) => setInputShopId(e.target.value)}
            />
          </Box>
          <Button
            variant="outlined"
            onClick={handleGetShop}
            disabled={!inputShopId || shopLoading}
          >
            GET
          </Button>
        </Box>
      </Box>

      <Divider />

      {!shopLoading && (shopError || shop) && (
        <Box paddingTop="2rem">
          <Box
            display="flex"
            flexDirection="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="subtitle1">
              STATUS:{" "}
              <Typography
                component="span"
                variant="subtitle1"
                color={shopError ? "error" : "success"}
                display="inline"
              >
                {shopError ? shopError.status : "200"}
              </Typography>
            </Typography>
            <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 1 }}>
              <ToggleButtonGroup
                color="standard"
                value={view}
                exclusive
                onChange={(_, val) => val && setView(val)}
              >
                <ToggleButton value="Table" sx={{ paddingX: "2rem" }}>
                  Table
                </ToggleButton>
                <ToggleButton value="JSON" sx={{ paddingX: "2rem" }}>
                  JSON
                </ToggleButton>
              </ToggleButtonGroup>
            </Box>
          </Box>
          <Box>
            {view === "Table" ? (
              <TableResponse content={shop} error={shopError} />
            ) : (
              <JsonResponse content={shop || shopError} />
            )}
          </Box>
        </Box>
      )}
    </>
  );
}
