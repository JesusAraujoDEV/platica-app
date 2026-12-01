import { useCallback, useEffect, useState } from "react";
import { fetchTransactionsPage, type Transaction } from "@/services/transactions";

const PAGE = 20;

/** Cursor-paginated movements list (grouped=1 endpoint): first page, refresh and infinite scroll. */
export function useTransactionsFeed() {
  const [items, setItems] = useState<Transaction[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [refreshing, setRefreshing] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setRefreshing(true);
    setError(null);
    try {
      const page = await fetchTransactionsPage({ pageSize: PAGE });
      setItems(page.items);
      setCursor(page.nextCursorDate);
      setHasMore(page.hasMore);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => void reload(), [reload]);

  const loadMore = useCallback(async () => {
    if (loadingMore || refreshing || !hasMore || !cursor) return;
    setLoadingMore(true);
    try {
      const page = await fetchTransactionsPage({ pageSize: PAGE, cursorDate: cursor });
      // Cursor is date-based; dedup by id guards same-date overlap at page seams.
      setItems((prev) => [...prev, ...page.items.filter((n) => !prev.some((p) => p.id === n.id))]);
      setCursor(page.nextCursorDate);
      setHasMore(page.hasMore);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setHasMore(false);
    } finally {
      setLoadingMore(false);
    }
  }, [loadingMore, refreshing, hasMore, cursor]);

  return { items, refreshing, loadingMore, error, reload, loadMore };
}
