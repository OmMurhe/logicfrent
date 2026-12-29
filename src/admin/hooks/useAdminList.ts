import {
  useState,
  useEffect,
  useCallback,
} from "react";

import { DEFAULT_PAGE_SIZE } from "../admin.constants";
import { useDebounce } from "./useDebounce";

import type {
  AdminFilter,
  PagedResponse,
} from "../types/admin.types";

type FetchRecords<T> = (
  filter: AdminFilter,
  signal?: AbortSignal
) => Promise<PagedResponse<T>>;

export function useAdminList<T>(
  fetchRecords: FetchRecords<T>
) {
  const [filter, setFilter] = useState<AdminFilter>({
    pageNumber: 1,
    pageSize: DEFAULT_PAGE_SIZE,
  });

  const [data, setData] =
    useState<PagedResponse<T> | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const debouncedSearch = useDebounce(
    filter.search ?? "",
    400
  );

  const refresh = useCallback(() => {
    setRefreshKey((previous) => previous + 1);
  }, []);

  const {
    pageNumber,
    pageSize,
    status,
    isRead,
    fromDate,
    toDate,
    search,
  } = filter;

  const isSearchPending =
    (search ?? "") !== debouncedSearch;

  const invalidDateRange = Boolean(
    fromDate && toDate && fromDate > toDate
  );

  useEffect(() => {
    if (invalidDateRange || isSearchPending) {
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();

    async function loadRecords() {
      setIsLoading(true);
      setError("");

      try {
        const response = await fetchRecords(
          {
            pageNumber,
            pageSize,
            search: debouncedSearch,
            status,
            isRead,
            fromDate,
            toDate,
          },
          controller.signal
        );

        if (controller.signal.aborted) return;

        const lastPage = Math.max(
          1,
          response.totalPages
        );

        if (pageNumber > lastPage) {
          setFilter((previous) => ({
            ...previous,
            pageNumber: lastPage,
          }));

          return;
        }

        setData(response);
      } catch (error) {
        if (controller.signal.aborted) return;

        setError(
          error instanceof Error
            ? error.message
            : "Unable to load records."
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadRecords();

    return () => controller.abort();

  }, [
    fetchRecords,
    pageNumber,
    pageSize,
    debouncedSearch,
    status,
    isRead,
    fromDate,
    toDate,
    refreshKey,
    invalidDateRange,
    isSearchPending,
  ]);

  function changePage(page: number) {
    setFilter((previous) => ({
      ...previous,
      pageNumber: page,
    }));
  }

  function changePageSize(size: number) {
    setFilter((previous) => ({
      ...previous,
      pageNumber: 1,
      pageSize: size,
    }));
  }

  return {
    filter,
    setFilter,
    data,
    isLoading: isLoading || isSearchPending,
    invalidDateRange,
    error,
    refresh,
    changePage,
    changePageSize,
  };
}