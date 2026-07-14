import React, { useContext } from "react";
import { PageContext } from "../utils/PageContext";
import { useDetailCategories, useEditCategories } from "../Hooks/useCategories";
import { useNavigate } from "react-router-dom";

const EditCategory: React.FC = () => {
  const navigate = useNavigate();
  const pageCtx = useContext(PageContext);
  const IdEdiiting = pageCtx.editingId;
  if (IdEdiiting === null) {
    throw new Error("editingId is required for EditProduct");
  }
  const id: number = IdEdiiting;
  const {
    data: categoryDetail,
    error: categoryDetailError,
    isError: categoryDetailIsError,
    isPending: categoryDetailIsPending,
  } = useDetailCategories(id);

  const { mutate, error, isError, isPending } = useEditCategories();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = fd.get("name") as string;
    if (IdEdiiting === null) return;

    mutate(
      { id: IdEdiiting, category: { name } },
      {
        onSuccess: () => {
          pageCtx.closeEditCategory();
          navigate("/dashboard/brands");
        },
      },
    );
  }
  function handleClose() {
    pageCtx.closeEditCategory();
  }
  if (categoryDetailIsPending) {
    return <p> در حال ثبت ویرایش...</p>;
  }
  if (categoryDetailIsError) {
    return <p>{categoryDetailError.message}</p>;
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/65 z-40"></div>
      <div className="fixed inset-0 bg-cyan-600/80 rounded-[10px] border-2 border-white w-[400px] h-[200px] top-[250px] left-[650px] z-50 p-3">
        <h1 className="text-white font-byekan text-[25px]">برند جدید</h1>
        <form onSubmit={handleSubmit} className="p-4">
          <div className="text-white flex gap-x-[10px]">
            <label htmlFor="name">نام برند</label>
            <input
              type="text"
              id="name"
              name="name"
              defaultValue={categoryDetail ? categoryDetail.name : ""}
              className="border border-white px-2 rounded-[8px]"
            />
          </div>
          <div className="flex justify-end mt-[15px]  p-4 gap-x-[25px]">
            <button
              type="submit"
              className="border border-pink-100 rounded-[5px] w-fit h-fit px-2 bg-pink-300"
            >
              تایید
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="border border-pink-100 rounded-[5px] w-fit h-fit px-2 bg-pink-200"
            >
              بستن
            </button>
          </div>
          {isPending && <p>در حال ارسال داده به سرور...</p>}
          {isError && <p className="text-red-700">{error.message}</p>}
        </form>
      </div>
    </>
  );
};

export default EditCategory;
