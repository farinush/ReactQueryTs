import { apiTs } from "./apiClient";
interface Product {
  id: number;
  name: string;
  category: number;
  created_at: string;
  updated_at: string;
  description: string;
  price: string;
  image: string;
  image_url: string;
}
interface Products {
  count: number;
  next: string | null;
  previous: string | null;
  results: Product[];
}

interface SignalProps {
  signal?: AbortSignal;
}
interface ProductsType extends SignalProps {
  pageParam: number;
  pageSize: number;
  searchTerm: string;
  ordering: string;
  category?: number;
}
interface DetailType extends SignalProps {
  id: number;
}
// interface ProductChange {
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

export async function fetchProducts({
  pageParam = 1,
  pageSize = 8,
  searchTerm,
  ordering,
  category,
  signal,
}: ProductsType): Promise<Products> {
  const { data } = await apiTs.get<Products>("/products/", {
    signal,
    params: {
      page: pageParam,
      page_size: pageSize,
      search: searchTerm,
      ordering,
      ...(category !== undefined ? { category } : {}),
      // ...(searchTerm ? { search: searchTerm } : {}),
      // ...(ordering ? { ordering } : {}),
    },
  });
  console.log(data);
  return data;
}

export async function fetchDetailProducts({
  id,
  signal,
}: DetailType): Promise<Product> {
  const { data } = await apiTs.get<Product>(`/products/${id}/`, {
    signal,
  });
  return data;
}

export async function fetchPostProducts(product: FormData): Promise<Product> {
  const { data } = await apiTs.post<Product>("/products/", product);
  return data;
}

export async function fetchEditProducts({
  id,
  product,
}: EditType): Promise<Product> {
  const { data } = await apiTs.put<Product>(`/products/${id}/`, product);
  return data;
}
export async function fetchDeleteProduct(id: number): Promise<void> {
  const { data } = await apiTs.delete<void>(`/products/${id}/`);
  return data;
}
