import useSWR from "swr";
import { useMemo } from "react";

import { fetcher, shopManagementEndpoints } from "src/lib/shopManagement-axios";

// ----------------------------------------------------------------------

const swrOptions = {
  revalidateIfStale: false,
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
  revalidateOnMount: true,
};

// ----------------------------------------------------------------------

export function useShopManagementGetShop(shopId) {
  let url = shopId ? [shopManagementEndpoints.shop.getShop] : "";

  url = url && url.map((u) => u.replace(":shopId", shopId));

  const { data, isLoading, error, isValidating } = useSWR(
    url,
    fetcher,
    swrOptions,
  );

  const memoizedValue = useMemo(
    () => ({
      shop: data?.shop,
      shopLoading: isLoading,
      shopError: error,
      shopValidating: isValidating,
    }),
    [data?.product, error, isLoading, isValidating],
  );

  return memoizedValue;
}

export function useShopManagementListShops() {
  const url = [shopManagementEndpoints.shop.listShops];

  const { data, isLoading, error, isValidating } = useSWR(url, fetcher, {
    ...swrOptions,
    keepPreviousData: true,
  });

  const memoizedValue = useMemo(
    () => ({
      searchResults: data?.shops || [],
      searchLoading: isLoading,
      searchError: error,
      searchValidating: isValidating,
      searchEmpty: !isLoading && !isValidating && !data?.shops?.length,
    }),
    [data?.shops, error, isLoading, isValidating],
  );

  return memoizedValue;
}
