import { useSearchParams } from "next/navigation";

// Splits a list into pages. The current page comes from the address, for
// example ?page=2, so the back button and shared links work.
const usePagination = <T>(items: T[], pageSize: number) => {
  const requested = Math.floor(Number(useSearchParams().get("page"))) || 1;
  const pageCount = Math.max(Math.ceil(items.length / pageSize), 1);
  const page = Math.min(Math.max(requested, 1), pageCount);
  const start = (page - 1) * pageSize;

  return {
    page,
    pageCount,
    pageItems: items.slice(start, start + pageSize),
    first: items.length === 0 ? 0 : start + 1,
    last: Math.min(start + pageSize, items.length),
  };
};

export default usePagination;
