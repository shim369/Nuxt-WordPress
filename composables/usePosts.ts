import type { Wpdata } from '@/types/wpdata'

export const usePosts = (perPage: number) =>
  useFetch<Wpdata[]>(useRuntimeConfig().public.API_BASE_URL as string, {
    query: { per_page: perPage, page: 1 },
  })

export const usePost = (id: number) =>
  useFetch<Wpdata>(`${useRuntimeConfig().public.API_BASE_URL}/${id}`)
