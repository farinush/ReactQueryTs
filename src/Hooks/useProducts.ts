import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query";
import {
  fetchDeleteProduct,
  fetchDetailProducts,
  fetchEditProducts,
  fetchPostProducts,
  fetchProducts,
} from "../Api/productsFetch";
import { queryClient } from "../utils/queryClient";
import { useNavigate } from "react-router-dom";

interface productsType {
  page: number;
  pageSize: number;
  searchTerm: string;
  ordering: string;
  category?: number;
}
export function useProducts({
  pageSize,
  searchTerm,
  ordering,
  category,
}: Omit<productsType, "page">) {
  return useInfiniteQuery({
    queryKey: ["products", pageSize, searchTerm, ordering, category],
    queryFn: ({ pageParam = 1, signal }) =>
      fetchProducts({
        pageParam: pageParam as number,
        pageSize,
        searchTerm,
        ordering,
        category,
        signal,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (!lastPage.next) return undefined;
      const url = new URL(lastPage.next);
      const nextPage = url.searchParams.get("page");
      return nextPage ? parseInt(nextPage) : undefined;
    },
  });
}
export function useDetailProducts(id: number) {
  return useQuery({
    queryKey: ["products", id],
    queryFn: ({ signal }) => fetchDetailProducts({ signal, id }),
    enabled: !!id,
  });
}
// interface ProductType {
//   name: string;
//   category: number;
//   description: string;
//   price: string;
//   image?: File;
// }
interface EditType {
  id: number;
  product: FormData;
}
export function usePostProducts() {
  return useMutation({
    mutationFn: (product: FormData) => fetchPostProducts(product),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}
export function useEditProducts() {
  return useMutation({
    mutationFn: ({ id, product }: EditType) =>
      fetchEditProducts({ id, product }),
    onSuccess: async (_, variables) => {
      await queryClient.invalidateQueries({ queryKey: ["products"] });
      await queryClient.invalidateQueries({
        queryKey: ["products", variables.id],
      });
    },
  });
}
export function useDeleteProducts() {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: (id: number) => fetchDeleteProduct(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["products"] });
      navigate("/dashboard/cars");
    },
  });
}
