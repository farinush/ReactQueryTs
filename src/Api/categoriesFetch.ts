import { apiTs } from "./apiClient";

interface Categories {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
}

interface SignalProps {
  signal?: AbortSignal;
}
interface categoriesType extends SignalProps {
  searchTerm: string;
  ordering: string;
}
interface DetailCategoryProps extends SignalProps {
  id: number;
}
interface CategoryType {
  name: string;
}
interface EditCategoryProps {
  id: number;
  category: CategoryType;
}

export async function fetchCategories({
  signal,
  searchTerm,
  ordering,
}: categoriesType): Promise<Categories[]> {
   console.log("search:", searchTerm);
  const { data } = await apiTs.get<Categories[]>("/categories/", {
    signal,
    params: { search: searchTerm, ordering },
  });
  return data;
}

export async function fetchDetailCategory({
  signal,
  id,
}: DetailCategoryProps): Promise<Categories> {
  const { data } = await apiTs.get<Categories>(`/categories/${id}/`, {
    signal,
  });
  return data;
}

export async function fetchPostCategory(
  category: CategoryType,
): Promise<Categories> {
  const { data } = await apiTs.post<Categories>("/categories/", category);
  return data;
}

export async function fetchEditCategory({
  id,
  category,
}: EditCategoryProps): Promise<Categories> {
  const { data } = await apiTs.put<Categories>(`/categories/${id}/`, category);
  return data;
}

export async function fetchDeleteCategory(id: number): Promise<void> {
  const { data } = await apiTs.delete<void>(`/categories/${id}/`);
  return data;
}
