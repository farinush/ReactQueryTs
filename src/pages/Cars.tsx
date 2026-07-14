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

  const categoryName = categoryData?.map((item) =>
    item.id === category ? item.name : "",
  );
  function handleDelete(id: number) {
    setDeletingId(id);
    mutate(id);
  }
  function handleOpenEdit(id: number) {
    pageCtx.openEdit(id);
  }

  if (categoryIsPending) {
    return <p className="font-byekan">درحال بارگذاری برندها...</p>;
  }
  if (categoryIsError) {
    return <p>{categoryError.message}</p>;
  }

  return (
    <div className="font-byekan">
      <div className="mt-[10px] mx-20">
        <input
          type="search"
          placeholder="سرچ "
          onChange={handleInput}
          className="border bg-white/55 border-black w-[20%] rounded-[8px] px-5"
        />
      </div>
      <div className="flex justify-between mx-5">
        <div>
          <h1 className="text-[30px] font-byekan mx-15 mt-[5px]">خودرو ها</h1>
        </div>
        <div className="border border-blue-800 w-fith-fit py-2 px-3 mx-17 flex justify-center items-center text-white bg-blue-700 rounded-[10px] text-[20px] hover:-translate-y-0.5 duration-75 ease-in-out transition-all hover:bg-blue-700/65">
          <button onClick={handleOpenNew}>+ خودرو جدید</button>
        </div>
      </div>
      <Window />
      {productsData && (
        <div className="mx-20 px-4 flex gap-x-[10px] bg-blue-700 text-blue-200 items-center font-semibold border border-blue-800 rounded-[8px] w-[200px] h-[50px]">
          <h1>تعداد کل خودروها :</h1>
          <h1>{totalCount}</h1>
        </div>
      )}
      <div className="flex justify-between mx-10 items-center mt-[8px]">
        <div className="w-[50%] flex gap-x-[20px] text-[16px] text-gray-600 font-bold">
          <div className="flex gap-x-[10px] items-center text-[20px] mx-10 font-semibold">
            <CiTextAlignRight />
            <h1 className="text-[16px] text-black">مرتب سازی:</h1>
          </div>
          <div>
            <button
              onClick={() => setOrdering("name")}
              className="w-fit h-fit p-1 hover:border hover:border-black hover:rounded-[5px]"
            >
              نام
            </button>
          </div>
          <div>
            <button
              onClick={() => setOrdering("price")}
              className="w-fit h-fit p-1 hover:border hover:border-black hover:rounded-[5px]"
            >
              ارزان ترین
            </button>
          </div>
          <div>
            <button
              onClick={() => setOrdering("-price")}
              className="w-fit h-fit p-1 hover:border hover:border-black hover:rounded-[5px]"
            >
              گران ترین
            </button>
          </div>
          <div>
            <button
              onClick={() => setOrdering("-created_at")}
              className="w-fit h-fit p-1 hover:border hover:border-black hover:rounded-[5px]"
            >
              جدیدترین
            </button>
          </div>
        </div>
        <div className=" mx-4 flex items-center gap-x-[10px] w-[25%]">
          <button className="relative text-[22px] flex gap-x-[5px] w-[42%] h-fit border border-blue-500 rounded-[8px] px-1 items-center hover:bg-blue-300/65">
            <div>
              <CiBoxList />
            </div>
            <div className="mx-1">
              <h1 className="absolute px-2 text-white text-bold top-0 left-0 text-[16px]">
                {category ? categoryName : "  فیلتر براساس برندها"}
              </h1>
              <select
                name="category"
                id="category"
                required
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value ? Number(e.target.value) : "")
                }
                className="absolute top-0 left-0 opacity-0 text-[15px] focus:outline-none"
              >
                <option value="">همگی برندها</option>
                {categoryData.map((item) => {
                  return (
                    <option
                      key={item.id}
                      value={item.id}
                      className="flex gap-x-[2px]"
                    >
                      {item.name}
                    </option>
                  );
                })}
              </select>
            </div>
          </button>
        </div>
      </div>
      <div className="mt-[15px] text-white text-[18px]  grid grid-cols-6 mx-auto text-center w-[90%]">
        <h1>نام خودرو</h1>
        <h1>قیمت واحد خودرو</h1>
        <h1>نام برند</h1>
        <h1>تاریخ ایجاد</h1>
        <h1>تاریخ به روز رسانی</h1>
      </div>
      <hr className="border border-black my-[10px]  w-[90%] mx-auto" />
      {productsData && categoryData && (
        <div className="relative border border-black bg-white/55 h-148  mx-auto text-center p-3 w-[90%] flex gap-y-0.5 flex-col">
          <div className=" h-127.5 overflow-y-auto">
            {allproducts?.map((item) => {
              const categoryObject = categoryData?.find(
                (cat) => cat.id === item.category,
              );
              return (
                <div key={item.id}>
                  <div className="grid grid-cols-6 hover:-translate-y-0.5 duration-100 transition-all ease-in-out hover:font-semibold">
                    <h1>{item.name}</h1>
                    <h1>{currencyFormatter.format(Number(item.price))}</h1>
                    <h1>{categoryObject?.name ?? "-"}</h1>
                    <h1>
                      {new Date(item.created_at).toLocaleDateString("fa-IR")}
                    </h1>
                    <h1>
                      {new Date(item.updated_at).toLocaleDateString("fa-IR")}
                    </h1>
                    <div className="flex gap-x-1.25 items-center">
                      <button
                        disabled={isPendingDelete && deletingId === item.id}
                        onClick={() => handleDelete(item.id)}
                        className="bg-red-700/45 rounded-[8px] px-2 py-1 w-24 h-fit"
                      >
                        {isPendingDelete && deletingId === item.id
                          ? "درحال حذف..."
                          : "حذف"}
                      </button>
                      /
                      <button
                        onClick={() => handleOpenEdit(item.id)}
                        className="bg-green-700/45 rounded-lg px-2 py-1 w-fit h-fit"
                      >
                        ویرایش
                      </button>
                    </div>
                  </div>
                  <hr className="border border-black my-[12px]  w-[90%] mx-auto" />
                </div>
              );
            })}
          </div>
          <div className="flex gap-x-[10px] items-center px-10">
            <div className="flex gap-x-[10px]">
              <h1>تعداد درهر صفحه</h1>
              <select
                className="border border-blue-600 rounded-[5px] focus:outline-none"
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                }}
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
              className="w-fit h-fit px-2 border border-cyan-800 rounded-[10px]"
            >
              مشاهده بیشتر
            </button>
          </div>
          {isErrorDelete && (
            <p className="text-red-500">{errorDelete.message}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Cars;
