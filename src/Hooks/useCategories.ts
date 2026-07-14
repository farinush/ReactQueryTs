import { useMutation, useQuery } from "@tanstack/react-query";
import {
  fetchCategories,
  fetchDeleteCategory,
  fetchDetailCategory,
  fetchEditCategory,
  fetchPostCategory,
} from "../Api/categoriesFetch";
import { queryClient } from "../utils/queryClient";
import { useNavigate } from "react-router-dom";
interface categoriesType {
  searchTerm: string;
  ordering: string;
}
export function useCategories({ searchTerm, ordering }: categoriesType) {
  return useQuery({
    queryKey: ["categories", searchTerm, ordering],
    queryFn: ({ signal }) => fetchCategories({ signal, searchTerm, ordering }),
    placeholderData: (prev) => prev,
  });
}
export function useCategories2() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: ({ signal }) => fetchCategories({ signal, searchTerm:"", ordering:"" }),
    placeholderData: (prev) => prev,
  });
}
export function useDetailCategories(id: number) {
  return useQuery({
    queryKey: ["categories", id],
    queryFn: ({ signal }) => fetchDetailCategory({ signal, id }),
    enabled: !!id,
  });
}
interface CategoryType {
  name: string;
}
interface EditType {
  id: number;
  category: CategoryType;
}
export function usePostCategories() {
  return useMutation({
    mutationFn: (category: CategoryType) => fetchPostCategory(category),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["categories"] });
      await queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function useEditCategories() {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: ({ id, category }: EditType) =>
      fetchEditCategory({ id, category }),
    onSuccess: async (_, variables) => {
      await queryClient.invalidateQueries({ queryKey: ["categories"] });
      await queryClient.invalidateQueries({ queryKey: ["products"] });
      await queryClient.invalidateQueries({
        queryKey: ["categories", variables.id],
      });
      navigate("/dashboard/brands");
    },
  });
}
export function useDeleteCategories() {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: (id: number) => fetchDeleteCategory(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["categories"] });
      await queryClient.invalidateQueries({ queryKey: ["products"] });
      navigate("/dashboard/brands");
    },
  });
}
