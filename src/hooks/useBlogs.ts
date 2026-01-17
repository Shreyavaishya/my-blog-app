import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const API_URL = 'http://localhost:3000/blogs';

export interface Blog {
  id: number;
  title: string;
  category: string[];
  description: string;
  date: string;
  coverImage: string;
  content: string;
}

export const useBlogs = () => useQuery<Blog[]>({
  queryKey: ['blogs'],
  queryFn: async () => (await axios.get(API_URL)).data,
});

export const useBlog = (id: number | null) => useQuery<Blog>({
  queryKey: ['blog', id],
  queryFn: async () => (await axios.get(`${API_URL}/${id}`)).data,
  enabled: !!id,
});

export const useCreateBlog = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (newBlog: Partial<Blog>) => axios.post(API_URL, newBlog),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['blogs'] }),
  });
};