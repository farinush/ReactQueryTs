import React, {   useState } from "react";
import type { ReactNode } from "react";
interface ContextType {
  page: string;
  editingId: number | null;
  openNew: () => void;
  closeNew: () => void;
  openEdit: (id: number) => void;
  closeEdit: () => void;
  openNewCategory: () => void;
  closeNewCategory: () => void;
  openEditCategory: (id: number) => void;
  closeEditCategory: () => void;
}
export const PageContext = React.createContext<ContextType>({
  page: "",
  editingId: null,
  openNew: () => {},
  closeNew: () => {},
  openEdit: () => {},
  closeEdit: () => {},
  openNewCategory: () => {},
  closeNewCategory: () => {},
  openEditCategory: () => {},
  closeEditCategory: () => {},
});
interface PageContextProviderProps {
  children: ReactNode;
}
export default function PageContextProvider({
  children,
}: PageContextProviderProps) {
  const [page, setPage] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  function openNew() {
    setPage("newproduct");
  }
  function closeNew() {
    setPage("");
  }
  function openEdit(id: number) {
    setEditingId(id);
    setPage("editproduct");
  }
  function closeEdit() {
    setEditingId(null);
    setPage("");
  }
  function openNewCategory() {
    setPage("newcategory");
  }
  function closeNewCategory() {
    setPage("");
  }
  function openEditCategory(id: number) {
    setEditingId(id);
    setPage("editcategory");
  }
  function closeEditCategory() {
    setEditingId(null);
    setPage("");
  }
  const pageCtx = {
    page,
    editingId,
    openNew,
    closeNew,
    openEdit,
    closeEdit,
    openNewCategory,
    closeNewCategory,
    openEditCategory,
    closeEditCategory,
  };

  return (
    <PageContext.Provider value={pageCtx}>{children}</PageContext.Provider>
  );
}
