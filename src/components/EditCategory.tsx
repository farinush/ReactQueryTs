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
      <div className="fixed inset-0 z-50 mx-auto my-8 flex max-h-[90vh] w-[min(92vw,420px)] items-start justify-center rounded-[10px] border-2 border-white bg-cyan-600/80 p-3 shadow-2xl">
        <div className="w-full">
          <h1 className="text-[25px] text-white font-byekan">برند جدید</h1>
          <form onSubmit={handleSubmit} className="p-4">
            <div className="flex gap-x-2.5 text-white">
              <label htmlFor="name">نام برند</label>
              <input
                type="text"
                id="name"
                name="name"
                defaultValue={categoryDetail ? categoryDetail.name : ""}
                className="rounded-lg border border-white px-2"
              />
            </div>
            <div className="mt-3.75 flex justify-end gap-x-6.25 p-4">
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
      </div>
    </>
  );
};

export default EditCategory;
