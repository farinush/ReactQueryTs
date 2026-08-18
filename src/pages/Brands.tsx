import React, { useContext, useEffect, useRef, useState } from "react";
import Window2 from "../components/Window2";
import { useCategories, useDeleteCategories } from "../Hooks/useCategories";
import { PageContext } from "../utils/PageContext";
import { CiTextAlignRight } from "react-icons/ci";
import { debounce, type DebouncedFunc } from "lodash";

const Brands = () => {
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [ordering, setOrdering] = useState("-created_at");
  const pageCtx = useContext(PageContext);

  const debouncesearch = useRef<DebouncedFunc<(value: string) => void> | null>(
    null,
  );

  useEffect(() => {
    debouncesearch.current = debounce((value: string) => {
      setSearchTerm(value);
    }, 500);

    return () => {
      debouncesearch.current?.cancel();
    };
  }, []);

  function handleInput(e: React.ChangeEvent<HTMLInputElement>) {
    debouncesearch.current?.(e.target.value);
  }

  const {
    data: categoryData,
    error: categoryError,
    isError: categoryIsError,
    isPending: categoryIsPending,
  } = useCategories({ searchTerm, ordering });

  const {
    mutate: mutateDelete,
    error: deleteError,
    isError: deleteIsError,
    isPending: deleteIsPending,
  } = useDeleteCategories();

  function handleDelete(id: number) {
    setDeletingId(id);
    mutateDelete(id);
  }

  function handleOpenNew() {
    pageCtx.openNewCategory();
  }

  function handleOpenEdit(id: number) {
    pageCtx.openEditCategory(id);
  }

  if (categoryIsPending) {
    return <p className="p-6 text-white">در حال بارگذاری برندها....</p>;
  }

  if (categoryIsError) {
    return <p className="p-6 text-red-500">{categoryError.message}</p>;
  }

  return (
    <div className="font-byekan text-slate-800">
      <div className="mx-auto w-full max-w-6xl px-3 pt-6 sm:px-5">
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
            دسته بندی ها
          </h1>
          <button
            onClick={handleOpenNew}
            className="w-full rounded-xl border border-blue-700 bg-blue-600 px-3 py-2 text-sm text-white transition hover:bg-blue-500 sm:w-auto"
          >
            ایجاد دسته بندی +
          </button>
        </div>

        <div className="mb-4 flex flex-wrap items-center gap-3 text-[16px] text-slate-700">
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
            onClick={() => setOrdering("-created_at")}
            className="rounded-md px-2 py-1 transition hover:bg-slate-100"
          >
            جدیدترین
          </button>
        </div>

        <Window2 />

        <div className="hidden grid-cols-4 gap-3 border-b border-slate-200 pb-3 text-center text-base font-semibold text-slate-700 md:grid">
          <h1>نام گروه بندی</h1>
          <h1>تاریخ ایجاد</h1>
          <h1>تاریخ به روز رسانی</h1>
          <h1>عملیات</h1>
        </div>

        {categoryData && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
            <div className="space-y-3">
              {categoryData.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-3 transition hover:shadow-sm md:p-4"
                >
                  <div className="grid gap-2 md:grid-cols-4 md:items-center md:text-center">
                    <div className="md:flex md:items-center md:justify-center">
                      <span className="font-semibold text-slate-800 md:hidden">
                        نام گروه بندی:{" "}
                      </span>
                      <h1 className="text-slate-800">{item.name}</h1>
                    </div>
                    <div className="md:flex md:items-center md:justify-center">
                      <span className="font-semibold text-slate-800 md:hidden">
                        تاریخ ایجاد:{" "}
                      </span>
                      <h1 className="text-slate-800">
                        {new Date(item.created_at).toLocaleDateString("fa-IR")}
                      </h1>
                    </div>
                    <div className="md:flex md:items-center md:justify-center">
                      <span className="font-semibold text-slate-800 md:hidden">
                        تاریخ به روز رسانی:{" "}
                      </span>
                      <h1 className="text-slate-800">
                        {new Date(item.updated_at).toLocaleDateString("fa-IR")}
                      </h1>
                    </div>
                    <div className="flex items-center justify-start gap-2 md:justify-center">
                      <button
                        disabled={deleteIsPending && deletingId === item.id}
                        onClick={() => handleDelete(item.id)}
                        className="rounded-lg bg-red-500/90 px-2 py-1 text-sm text-white disabled:opacity-60"
                      >
                        {deleteIsPending && deletingId === item.id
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
              ))}
            </div>

            {deleteIsError && (
              <div className="mt-3 text-red-500">
                <p>{deleteError.message}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Brands;
