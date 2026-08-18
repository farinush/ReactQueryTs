import type React from "react";
import { usePostProducts } from "../Hooks/useProducts";
import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { PageContext } from "../utils/PageContext";
import { useCategories2 } from "../Hooks/useCategories";

const NewProduct = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const pageCtx = useContext(PageContext);
  const { mutate, error, isError, isPending } = usePostProducts();
  const {
    data: categoryData,
    error: categoryError,
    isError: categoryIsError,
    isPending: categoryIsPending,
  } = useCategories2();

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files || e.target.files.length === 0) return;
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
  }
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (file) {
      fd.set("image", file);
    }
    mutate(fd, {
      onSuccess: () => {
        pageCtx.closeNew();
        navigate("/dashboard/cars");
      },
    });
  }
  function handleClose() {
    pageCtx.closeNew();
  }
  if (categoryIsPending) {
    return <p className="font-byekan">درحال بارگذاری برندها...</p>;
  }
  if (categoryIsError) {
    return <p>{categoryError.message}</p>;
  }
  return (
    <>
      <div className="fixed inset-0 bg-black/65 z-40"></div>
      <div className="fixed inset-0 z-50 mx-auto my-8 flex max-h-[90vh] w-[min(92vw,500px)] items-start justify-center rounded-[10px] border-2 border-white bg-cyan-600 p-3 shadow-2xl">
        <form onSubmit={handleSubmit} className="w-full overflow-y-auto">
          <h1 className="text-[25px] text-white mx-3">خودرو جدید</h1>
          <div className="flex items-center gap-x-[10px] mx-3 p-6">
            <label htmlFor="name">نام خودرو</label>
            <textarea
              name="name"
              id="name"
              required
              className="border border-black rounded-[8px]"
            ></textarea>
          </div>
          <div className="mx-8 flex items-center gap-x-[10px] px-2">
            <label htmlFor="price">قیمت</label>
            <input
              type="text"
              name="price"
              id="price"
              required
              className="w-[20%] rounded-[8px] border border-black"
            />
            <span>$ (دلار آمریکا)</span>
          </div>
          {categoryData && (
            <div className="w-fit h-fit border border-black flex mt-[30px] mx-10 p-2 rounded-[8px]">
              <h1>نام برند:</h1>
              <select
                name="category"
                id="category"
                required
                className="border border-blue-800 px-2 rounded-[5px] bg-white/40"
              >
                {categoryData.map((item) => {
                  return (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  );
                })}
              </select>
            </div>
          )}
          <div className="flex items-center gap-x-[10px] mx-3 p-6">
            <label htmlFor="description">توضیحات</label>
            <textarea
              name="description"
              required
              id="description"
              className="border w-[40%] p-1 border-black rounded-[8px]"
            ></textarea>
          </div>
          <div className="flex gap-x-[10px] mx-10">
            <label htmlFor="image">عکس خودرو</label>
            <input
              type="file"
              id="image"
              required
              onChange={handleImageChange}
              name="image"
              accept="image/*"
              className="border border-black rounded-[5px] px-2 w-[60%]"
            />
          </div>
          <div className="flex justify-end mx-10 mt-[15px] gap-x-[20px]">
            <button
              type="submit"
              className="w-fit h-fit px-2 py-1 border border-blue-800 bg-blue-700 cursor-pointer text-[18px] rounded-[5px]"
            >
              تایید
            </button>
            {isPending && <p className="font-byekan">درحال ثبت ...</p>}
            {isError && (
              <div className="font-byekan">
                <p>{error.message}</p>
              </div>
            )}
            <button
              type="button"
              className="w-fit h-fit px-2 py-1 border cursor-pointer border-blue-800 bg-blue-600 text-[18px] rounded-[5px]"
              onClick={handleClose}
            >
              بستن
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default NewProduct;
