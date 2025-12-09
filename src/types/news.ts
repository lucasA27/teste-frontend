import { z } from 'zod';

export const NewsSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
});

export const CreateNewsSchema = z.object({
  title: z.string().min(1, 'O título é obrigatório'),
  description: z.string().min(1, 'A descrição é obrigatória'),
});

export const UpdateNewsSchema = CreateNewsSchema.partial();

export type News = z.infer<typeof NewsSchema>;
export type CreateNewsDto = z.infer<typeof CreateNewsSchema>;
export type UpdateNewsDto = z.infer<typeof UpdateNewsSchema>;

export interface NewsFilter {
  page?: number;
  limit?: number;
  title?: string;
  description?: string;
  sort?: string;
  order?: 'ASC' | 'DESC';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}
