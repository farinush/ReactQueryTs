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
  useEffect(() => {
    console.log(searchTerm);
  }, [searchTerm]);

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
    return <p>در حال بارگذاری برندها....</p>;
  }
  if (categoryIsError) {
    return <p>{categoryError.message}</p>;
  }
  return (
    <div className="font-byekan">
      <div className="mx-20 mt-[50px]">
        <input
          type="search"
          placeholder="سرچ"
          onChange={handleInput}
          className="border border-white rounded-[8px] text-white px-5 w-[20%]"
        />
      </div>
      <div className="flex justify-between mx-5 p-4">
        <div>
          <h1 className="text-[30px] font-byekan mx-15 text-white mt-1.25">
            دسته بندی ها
          </h1>
        </div>
        <div className="border border-blue-800 w-fith-fit py-2 px-3 mx-17 flex justify-center items-center text-white bg-blue-700/45 rounded-[10px] text-[20px] hover:-translate-y-0.5 duration-75 ease-in-out transition-all hover:bg-blue-700/65">
          <button onClick={handleOpenNew}>ایجاد دسته بندی +</button>
        </div>
      </div>
      <div className="w-[50%] flex gap-x-[20px] mx-10 h-[50px] items-center text-[16px] text-blue-200 font-bold">
        <div className="flex gap-x-[10px] items-center text-[20px] ms-8 font-semibold">
          <CiTextAlignRight />
          <h1 className="text-[16px] text-white">مرتب سازی:</h1>
        </div>
        <div>
          <button
            onClick={() => setOrdering("name")}
            className="w-fit h-fit  px-2 hover:border hover:border-black hover:rounded-[5px]"
          >
            نام
          </button>
        </div>
        <div>
          <button
            onClick={() => setOrdering("-created_at")}
            className="w-fit h-fit px-2 hover:border hover:border-black hover:rounded-[5px]"
          >
            جدیدترین
          </button>
        </div>
      </div>
      <Window2 />
      <div className="mt-[15px] text-[18px] text-white  grid grid-cols-4 mx-auto text-center w-[90%]">
        <h1>نام گروه بندی</h1>
        <h1>تاریخ ایجاد</h1>
        <h1>تاریخ به روز رسانی</h1>
      </div>
      <hr className="border border-black my-[10px]  w-[90%] mx-auto" />
      {categoryData && (
        <div className=" border border-black bg-white/55 h-140.75  mx-auto text-center p-3 w-[90%] flex gap-y-0.5 flex-col">
          <div className=" overflow-y-auto">
            {categoryData.map((item) => {
              return (
                <div key={item.id}>
                  <div className="grid grid-cols-4 hover:-translate-y-0.5 duration-100 transition-all ease-in-out hover:font-semibold">
                    <h1>{item.name}</h1>
                    <h1>
                      {new Date(item.created_at).toLocaleDateString("fa-IR")}
                    </h1>
                    <h1>
                      {new Date(item.updated_at).toLocaleDateString("fa-IR")}
                    </h1>
                    <div className="flex gap-x-1.25 items-center">
                      <button
                        disabled={deleteIsPending && deletingId === item.id}
                        onClick={() => handleDelete(item.id)}
                        className="bg-red-700/45 rounded-[8px] px-2 py-1 w-24 h-fit"
                      >
                        {deleteIsPending && deletingId === item.id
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
          {deleteIsError && (
            <div className="text-red-500">
              <p>{deleteError.message}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Brands;
