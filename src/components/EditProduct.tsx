import type React from "react";
import { useContext, useState } from "react";
import { PageContext } from "../utils/PageContext";
import { useDetailProducts, useEditProducts } from "../Hooks/useProducts";
import { useCategories2 } from "../Hooks/useCategories";
import { useNavigate } from "react-router-dom";

const EditProduct = () => {
  const [file, setFile] = useState<File | null>(null);
  const [selectedPreview, setSelectedPreview] = useState<string | null>(null);
  const navigate = useNavigate();
  const pageCtx = useContext(PageContext);
  if (!pageCtx) {
    throw new Error("PageContext is missing");
  }
  const editingId = pageCtx.editingId;
  if (editingId === null) {
    throw new Error("editingId is required for EditProduct");
  }
  const id: number = editingId;
  const {
    data: productDetail,
    error: productDetailError,
    isError: productDetailIsError,
    isPending: productDetailIsPending,
  } = useDetailProducts(id);

  const { mutate, error, isError, isPending } = useEditProducts();
  const previewUrl = selectedPreview ?? productDetail?.image ?? null;
  const {
    data: categoryData,
    error: categoryError,
    isError: categoryIsError,
    isPending: categoryIsPending,
  } = useCategories2();

  function handleimageChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files || e.target.files.length === 0) return;
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;
    setFile(selectedFile);
    setSelectedPreview(URL.createObjectURL(selectedFile));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (file) {
      fd.set("image", file);
    }
    mutate(
      { id, product: fd },
      {
        onSuccess: () => {
          pageCtx.closeEdit();
          navigate("/dashboard/cars");
        },
      },
    );
  }

  function handleClose() {
    pageCtx.closeEdit();
  }
  if (productDetailIsPending) {
    return <p>در حال بارگذاری جزئیات محصول..</p>;
  }
  if (productDetailIsError) {
    return (
      <div>
        <h1>{productDetailError.message}</h1>
      </div>
    );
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
      <div className="fixed inset-0 z-50 mx-auto my-8 flex max-h-[90vh] w-[min(92vw,700px)] items-start justify-center rounded-[10px] bg-blue-400/75 p-4 shadow-2xl">
        <form onSubmit={handleSubmit} className="w-full overflow-y-auto">
          <h1 className="text-[25px] text-white mx-3">ایجاد محصول</h1>
          <div className="flex items-center gap-x-2.5 mx-3 p-6">
            <label htmlFor="name">نام محصول</label>
            <textarea
              name="name"
              id="name"
              defaultValue={productDetail?.name ?? ""}
              required
              className="border border-black rounded-lg"
            ></textarea>
          </div>
          <div className="flex items-center gap-x-2.5 mx-8 px-2">
            <label htmlFor="price">قیمت</label>
            <input
              type="text"
              name="price"
              id="price"
              defaultValue={productDetail?.price ?? ""}
              required
              className="border border-black w-[20%] rounded-lg"
            />
            تومان
          </div>
          {categoryData && (
            <div className="w-fit h-fit border border-black flex mt-7.5 mx-10 p-2 rounded-lg">
              <h1>نام گروه بندی:</h1>
              <select
                name="category"
                id="category"
                defaultValue={productDetail?.category ?? ""}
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
          <div className="flex items-center gap-x-2.5 mx-3 p-6">
            <label htmlFor="description">توضیحات</label>
            <textarea
              name="description"
              defaultValue={productDetail?.description ?? ""}
              id="description"
              className="border w-[40%] p-3 border-black rounded-lg"
            ></textarea>
          </div>
          <div className="flex gap-x-2.5 mx-10">
            <label htmlFor="image">عکس محصول</label>
            <input
              type="file"
              id="image"
              name="image"
              onChange={handleimageChange}
              accept="image/*"
              className="border border-black rounded-[5px] px-2 w-[60%]"
            />
            {previewUrl && (
              <img
                className="h-12 w-12 object-cover"
                src={previewUrl}
                alt="preview"
              />
            )}
          </div>
          <div className="flex justify-end mx-10 mt-3.75 gap-x-5">
            <button
              type="submit"
              className="w-fit h-fit px-2 py-1 border border-blue-800 bg-blue-700 cursor-pointer text-[18px] rounded-[5px]"
            >
              تایید
            </button>
            {isPending && <p className="font-byekan">درحال ثبت ...</p>}
            {isError && <p className="font-byekan">{error.message}</p>}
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

export default EditProduct;
