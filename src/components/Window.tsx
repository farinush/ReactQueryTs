import { useContext } from "react";
import NewProduct from "./NewProduct";
import EditProduct from "./EditProduct";
import { PageContext } from "../utils/PageContext";

const Window = () => {
  const pageCtx = useContext(PageContext);
  return (
    <>
      {pageCtx.page === "newproduct" && <NewProduct />}
      {pageCtx.page === "editproduct" && <EditProduct />}
    </>
  );
};

export default Window;
