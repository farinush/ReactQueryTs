import { useContext } from "react";
import { PageContext } from "../utils/PageContext";
import NewCategory from "./NewCategory";
import EditCategory from "./EditCategory";

const Window2 = () => {
  const pageCtx = useContext(PageContext);
  return (
    <>
      {pageCtx.page === "newcategory" && <NewCategory />}
      {pageCtx.page === "editcategory" && <EditCategory />}
    </>
  );
};

export default Window2;
