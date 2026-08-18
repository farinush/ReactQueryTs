import { CiBoxList, CiTextAlignRight } from "react-icons/ci";
import React, { useContext, useEffect, useRef, useState } from "react";
import Window from "../components/Window";
import { debounce, type DebouncedFunc } from "lodash";
import { PageContext } from "../utils/PageContext";
import { useDeleteProducts, useProducts } from "../Hooks/useProducts";
import { useCategories2 } from "../Hooks/useCategories";
import { currencyFormatter } from "../utils/currencyFormatter";

const Cars = () => {
  const [pageSize, setPageSize] = useState(8);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState<number | "">("");
  const [ordering, setOrdering] = useState("-created_at");
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const pageCtx = useContext(PageContext);

  const debouncedSetSearchRef = useRef<DebouncedFunc<
    (value: string) => void
  > | null>(null);

  useEffect(() => {
    debouncedSetSearchRef.current = debounce((value) => {
      setSearchTerm(value);
    }, 500);

    return () => {
      debouncedSetSearchRef.current?.cancel();
    };
  }, []);

  function handleInput(e: React.ChangeEvent<HTMLInputElement>) {
    debouncedSetSearchRef.current?.(e.target.value);
  }

  const {
    data: productsData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useProducts({
    pageSize,
    searchTerm,
    ordering,
    category: category === "" ? undefined : category,
  });

  const allproducts = productsData?.pages.flatMap((page) => page.results) ?? [];
  const totalCount = productsData?.pages[0]?.count ?? 0;

  const {
    data: categoryData,
    error: categoryError,
    isError: categoryIsError,
    isPending: categoryIsPending,
  } = useCategories2();

  function handleOpenNew() {
    pageCtx.openNew();
  }

  const {
    mutate,
    error: errorDelete,
    isError: isErrorDelete,
    isPending: isPendingDelete,
  } = useDeleteProducts();

  const selectedCategoryName =
    categoryData?.find((item) => item.id === category)?.name ?? "همگی برندها";

  function handleDelete(id: number) {
    setDeletingId(id);
    mutate(id);
  }

  function handleOpenEdit(id: number) {
    pageCtx.openEdit(id);
  }

  if (categoryIsPending) {
    return (
      <p className="p-5 font-byekan text-white">درحال بارگذاری برندها...</p>
    );
  }

  if (categoryIsError) {
    return <p className="p-5 text-red-500">{categoryError.message}</p>;
  }

  return (
    <div className="font-byekan text-slate-800">
      <div className="mx-auto w-full max-w-7xl px-3 py-4 sm:px-5">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <input
            type="search"
            placeholder="سرچ"
            onChange={handleInput}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-800 placeholder:text-slate-500 sm:max-w-xs"
          />
        </div>

        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
            خودرو ها
          </h1>
          <button
            onClick={handleOpenNew}
            className="w-full rounded-xl border border-blue-700 bg-blue-600 px-3 py-2 text-sm text-white transition hover:bg-blue-500 sm:w-auto"
          >
            + خودرو جدید
          </button>
        </div>

        <Window />

        {productsData && (
          <div className="mb-4 inline-flex items-center gap-2 rounded-lg border border-blue-700 bg-blue-50 px-4 py-2 text-sm text-blue-800">
            <span>تعداد کل خودروها :</span>
            <span className="font-bold">{totalCount}</span>
          </div>
        )}

        <div className="mb-4 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white/80 p-3 shadow-sm md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-[15px] text-slate-700">
            <div className="flex items-center gap-2 font-semibold text-slate-800">
              <CiTextAlignRight />
              <span>مرتب سازی:</span>
            </div>
            <button
              onClick={() => setOrdering("name")}
              className="rounded-md px-2 py-1 transition hover:bg-slate-100"
            >
              نام
            </button>
            <button
              onClick={() => setOrdering("price")}
              className="rounded-md px-2 py-1 transition hover:bg-slate-100"
            >
              ارزان ترین
            </button>
            <button
              onClick={() => setOrdering("-price")}
              className="rounded-md px-2 py-1 transition hover:bg-slate-100"
            >
              گران ترین
            </button>
            <button
              onClick={() => setOrdering("-created_at")}
              className="rounded-md px-2 py-1 transition hover:bg-slate-100"
            >
              جدیدترین
            </button>
          </div>

          <div className="w-full md:max-w-xs">
            <label className="flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-2 py-2 text-sm text-slate-800">
              <CiBoxList className="text-lg" />
              <span className="truncate">{selectedCategoryName}</span>
              <select
                name="category"
                id="category"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value ? Number(e.target.value) : "")
                }
                className="w-full bg-transparent text-right outline-none"
              >
                <option value="" className="text-slate-900">
                  همگی برندها
                </option>
                {categoryData.map((item) => (
                  <option
                    key={item.id}
                    value={item.id}
                    className="text-slate-900"
                  >
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="hidden grid-cols-6 gap-3 border-b border-slate-200 pb-3 text-center text-base font-semibold text-slate-200 md:grid">
          <h1>نام خودرو</h1>
          <h1>قیمت</h1>
          <h1>نام برند</h1>
          <h1>تاریخ ایجاد</h1>
          <h1>تاریخ به روز رسانی</h1>
          <h1>عملیات</h1>
        </div>

        {productsData && categoryData && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
            <div className="space-y-3">
              {allproducts.map((item) => {
                const categoryObject = categoryData.find(
                  (cat) => cat.id === item.category,
                );

                return (
                  <div
                    key={item.id}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-3 transition hover:shadow-sm md:p-4"
                  >
                    <div className="grid gap-2 md:grid-cols-6 md:items-center md:text-center">
                      <div className="md:flex md:items-center md:justify-center">
                        <span className="font-semibold text-slate-800 md:hidden">
                          نام خودرو:{" "}
                        </span>
                        <h1 className="text-slate-800">{item.name}</h1>
                      </div>
                      <div className="md:flex md:items-center md:justify-center">
                        <span className="font-semibold text-slate-800 md:hidden">
                          قیمت:{" "}
                        </span>
                        <h1 className="text-slate-800">
                          {currencyFormatter.format(Number(item.price))}
                        </h1>
                      </div>
                      <div className="md:flex md:items-center md:justify-center">
                        <span className="font-semibold text-slate-800 md:hidden">
                          نام برند:{" "}
                        </span>
                        <h1 className="text-slate-800">
                          {categoryObject?.name ?? "-"}
                        </h1>
                      </div>
                      <div className="md:flex md:items-center md:justify-center">
                        <span className="font-semibold text-slate-800 md:hidden">
                          تاریخ ایجاد:{" "}
                        </span>
                        <h1 className="text-slate-800">
                          {new Date(item.created_at).toLocaleDateString(
                            "fa-IR",
                          )}
                        </h1>
                      </div>
                      <div className="md:flex md:items-center md:justify-center">
                        <span className="font-semibold text-slate-800 md:hidden">
                          تاریخ به روز رسانی:{" "}
                        </span>
                        <h1 className="text-slate-800">
                          {new Date(item.updated_at).toLocaleDateString(
                            "fa-IR",
                          )}
                        </h1>
                      </div>
                      <div className="flex items-center justify-start gap-2 md:justify-center">
                        <button
                          disabled={isPendingDelete && deletingId === item.id}
                          onClick={() => handleDelete(item.id)}
                          className="rounded-lg bg-red-500/90 px-2 py-1 text-sm text-white disabled:opacity-60"
                        >
                          {isPendingDelete && deletingId === item.id
                            ? "درحال حذف..."
                            : "حذف"}
                        </button>
                        <button
                          onClick={() => handleOpenEdit(item.id)}
                          className="rounded-lg bg-emerald-500 px-2 py-1 text-sm text-white"
                        >
                          ویرایش
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex flex-col gap-3 border-t border-slate-200 pt-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <span>تعداد درهر صفحه</span>
                <select
                  className="rounded-md border border-blue-300 bg-white px-2 py-1 text-slate-800 focus:outline-none"
                  value={pageSize}
                  onChange={(e) => setPageSize(Number(e.target.value))}
                >
                  <option value={8}>8</option>
                  <option value={10}>10</option>
                  <option value={12}>12</option>
                  <option value={15}>15</option>
                </select>
              </div>

              <button
                onClick={() => fetchNextPage()}
                disabled={!hasNextPage || isFetchingNextPage}
                className="rounded-xl border border-cyan-700 bg-cyan-50 px-3 py-2 text-sm text-cyan-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isFetchingNextPage ? "در حال بارگذاری..." : "مشاهده بیشتر"}
              </button>
            </div>

            {isErrorDelete && (
              <p className="mt-3 text-red-500">{errorDelete.message}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Cars;
